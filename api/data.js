// api/data.js — Données stockées en localStorage côté frontend
// Auth: JWT uniquement (pas de DB, pas de webhook)
// Pages Facebook: stockées dans localStorage via le frontend
import crypto from 'crypto';
import { jwtVerify, requireAuth, enc, dec, ok, fail, cors, parseBody } from './_lib.js';

const GV = `https://graph.facebook.com/${process.env.META_GRAPH_VERSION || 'v18.0'}`;

// Storage in-memory par instance Vercel (reset à chaque cold start)
// Pour persistence réelle, connecter Vercel KV ou Neon ultérieurement
const store = {
  pages:    new Map(), // userId -> pages[]
  posts:    new Map(), // userId -> posts[]
  comments: new Map(), // userId -> comments[]
  ads:      new Map(), // userId -> ads[]
  settings: new Map(), // userId -> settings{}
};

function getStore(map, uid)       { return map.get(uid) || []; }
function setStore(map, uid, data) { map.set(uid, data); }
function getSettings(uid)         { return store.settings.get(uid) || {}; }
function saveSetting(uid, k, v)   { const s=getSettings(uid); s[k]=v; store.settings.set(uid,s); }

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') { cors(res); return res.status(204).end(); }

  const url  = new URL(req.url, `https://${req.headers.host}`);
  const path = url.pathname;
  const q    = Object.fromEntries(url.searchParams);

  try {
    // ── HEALTH (sans auth) ────────────────────────────────────────────────────
    if (path.includes('/health')) {
      return ok(res, { status:'ok', version:'5.0.0', storage:'stateless-jwt', timestamp:new Date().toISOString() });
    }

    const user = requireAuth(req);
    if (!user) return fail(res, 'Non authentifié — connectez-vous', 401);
    const uid = user.id;

    // ── SETTINGS ──────────────────────────────────────────────────────────────
    if (path.includes('/settings')) {
      if (req.method === 'GET') {
        const all  = getSettings(uid);
        const HIDE = ['meta_app_secret','anthropic_key','meta_user_token'];
        const safe = {};
        for (const [k,v] of Object.entries(all)) {
          if (HIDE.some(h=>k.includes(h))) { safe[k]='••••••••'; safe[k+'_set']=!!v; }
          else safe[k] = v;
        }
        // Injecter les env vars comme configurées
        if (process.env.META_APP_ID)     { safe.meta_app_id=process.env.META_APP_ID; }
        if (process.env.ANTHROPIC_API_KEY) { safe.anthropic_key='••••••••'; safe.anthropic_key_set=true; }
        return ok(res, { settings: safe });
      }
      if (req.method === 'POST') {
        const { key, value } = await parseBody(req);
        if (!key) return fail(res, 'key requis');
        saveSetting(uid, key, value);
        return ok(res, { saved:true, key });
      }
    }

    // ── TEST ──────────────────────────────────────────────────────────────────
    if (path.includes('/test') && req.method === 'POST') {
      const { service } = await parseBody(req);
      try {
        if (service === 'anthropic') {
          const key = process.env.ANTHROPIC_API_KEY || getSettings(uid).anthropic_key;
          if (!key) return ok(res, {ok:false,message:'ANTHROPIC_API_KEY manquant dans Vercel Settings'});
          const r = await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:10,messages:[{role:'user',content:'Hi'}]})});
          const d = await r.json();
          return ok(res, d.error?{ok:false,message:d.error.message}:{ok:true,message:'✅ Anthropic OK'});
        }
        if (service === 'meta') {
          const appId = process.env.META_APP_ID||getSettings(uid).meta_app_id;
          if (!appId) return ok(res, {ok:false,message:'META_APP_ID manquant dans Vercel Settings'});
          const r = await fetch(`${GV}/${appId}?fields=id,name`);
          const d = await r.json();
          return ok(res, d.error?{ok:false,message:d.error.message}:{ok:true,message:`✅ Meta App "${d.name}" OK`});
        }
        return ok(res, {ok:true,message:'✅ Système opérationnel'});
      } catch(e) { return ok(res, {ok:false,message:e.message}); }
    }

    // ── PAGES ─────────────────────────────────────────────────────────────────
    if (path.includes('/pages')) {
      if (req.method === 'GET') {
        // Lire pages depuis le header (envoyées par le frontend après OAuth)
        const pages = getStore(store.pages, uid);
        return ok(res, { pages, total:pages.length });
      }
      if (req.method === 'POST') {
        const b = await parseBody(req);
        // Si le frontend envoie les pages directement (après OAuth callback)
        if (b.pages) {
          setStore(store.pages, uid, b.pages);
          return ok(res, { synced:b.pages.length, pages:b.pages });
        }
        // Sync depuis Meta avec le token stocké
        const metaToken = getSettings(uid).meta_user_token;
        if (!metaToken) return fail(res, 'Compte Meta non connecté — Paramètres → Connecter Facebook');
        const pr = await fetch(`${GV}/me/accounts?access_token=${metaToken}&fields=id,name,category,fan_count,followers_count,picture{url},access_token&limit=30`);
        const pd = await pr.json();
        if (pd.error) return fail(res, pd.error.message);
        const pages = (pd.data||[]).map(p=>({page_id:p.id,page_name:p.name,category:p.category||'',fan_count:p.fan_count||0,followers_count:p.followers_count||0,picture_url:p.picture?.data?.url||'',access_token:p.access_token,status:'active'}));
        setStore(store.pages, uid, pages);
        return ok(res, { synced:pages.length, pages });
      }
    }

    // ── POSTS ─────────────────────────────────────────────────────────────────
    if (path.includes('/posts') && !path.includes('/agenda')) {
      if (req.method === 'GET') {
        let posts = getStore(store.posts, uid);
        if (q.status) posts = posts.filter(p=>(p.validation_status||p.status)===q.status);
        return ok(res, { posts:posts.slice(0,parseInt(q.limit||50)), total:posts.length });
      }
      if (req.method === 'POST') {
        const { action, post_id, ...b } = await parseBody(req);
        const posts = getStore(store.posts, uid);
        if (action==='validate' && post_id) {
          const val = b.action_type==='approve'?'approved':'rejected';
          const updated = posts.map(p=>p.id===post_id?{...p,validation_status:val,status:val}:p);
          setStore(store.posts, uid, updated);
          return ok(res, { post:updated.find(p=>p.id===post_id) });
        }
        if (action==='publish' && post_id) {
          const post  = posts.find(p=>p.id===post_id);
          if (!post) return fail(res,'Post introuvable',404);
          const pages = getStore(store.pages, uid);
          const page  = pages.find(p=>p.page_id===post.page_id);
          if (!page?.access_token) return fail(res,'Page introuvable — resynchronisez dans Paramètres',404);
          const r = await fetch(`${GV}/${post.page_id}/feed`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({access_token:page.access_token,message:post.content_arabic||post.content_text})});
          const rd = await r.json();
          if (rd.error) return fail(res, rd.error.message);
          const updated = posts.map(p=>p.id===post_id?{...p,status:'published',published_at:new Date().toISOString(),platform_post_id:rd.id}:p);
          setStore(store.posts, uid, updated);
          return ok(res, { success:true, platform_post_id:rd.id });
        }
        const id   = crypto.randomUUID();
        const post = { id, ...b, status:'pending', validation_status:'pending', created_at:new Date().toISOString() };
        setStore(store.posts, uid, [post,...posts]);
        return ok(res, { post }, 201);
      }
    }

    // ── AGENDA ────────────────────────────────────────────────────────────────
    if (path.includes('/agenda')) {
      if (req.method === 'GET') {
        const y = parseInt(q.year)||new Date().getFullYear();
        const m = parseInt(q.month)||new Date().getMonth()+1;
        const from = new Date(y,m-1,1), to = new Date(y,m,0,23,59,59);
        const posts = getStore(store.posts, uid).filter(p=>{
          if (!p.scheduled_at) return false;
          const d=new Date(p.scheduled_at); return d>=from&&d<=to;
        });
        return ok(res, { posts });
      }
      if (req.method === 'POST') {
        const { action, post_id, ...b } = await parseBody(req);
        const posts = getStore(store.posts, uid);
        if (action==='delete' && post_id) {
          setStore(store.posts, uid, posts.filter(p=>p.id!==post_id||p.status==='published'));
          return ok(res, { success:true });
        }
        const id   = crypto.randomUUID();
        const post = { id, ...b, status:'pending', validation_status:'pending', created_at:new Date().toISOString() };
        setStore(store.posts, uid, [post,...posts]);
        return ok(res, { post }, 201);
      }
    }

    // ── COMMENTS ─────────────────────────────────────────────────────────────
    if (path.includes('/comments')) {
      if (req.method === 'GET') {
        let comments = getStore(store.comments, uid);
        if (q.sentiment && q.sentiment!=='all') comments=comments.filter(c=>c.sentiment===q.sentiment);
        return ok(res, { comments:comments.slice(0,parseInt(q.limit||100)) });
      }
      if (req.method === 'POST') {
        const { page_id, comment_id, action, message, post_id } = await parseBody(req);
        const pages = getStore(store.pages, uid);
        const page  = pages.find(p=>p.page_id===page_id);
        if (!page?.access_token) return fail(res,'Page non connectée — synchronisez dans Paramètres');
        const token = page.access_token;

        if (post_id && !action) {
          const r = await fetch(`${GV}/${post_id}/comments?access_token=${token}&fields=id,message,from,created_time&limit=100&filter=stream`);
          const rd = await r.json();
          if (rd.error) return fail(res, rd.error.message);
          const comments = (rd.data||[]).map(c=>({id:c.id,page_id,message:c.message||'',author_name:c.from?.name||'Anonyme',author_id:c.from?.id||'',sentiment:'neutral',status:'active',created_time:c.created_time||new Date().toISOString()}));
          setStore(store.comments, uid, [...comments,...getStore(store.comments,uid).filter(c=>c.page_id!==page_id)]);
          return ok(res, { synced:comments.length, comments });
        }

        if (action && comment_id) {
          const comments = getStore(store.comments, uid);
          if (action==='like')   { await fetch(`${GV}/${comment_id}/likes`,{method:'POST',body:new URLSearchParams({access_token:token})}); return ok(res,{success:true}); }
          if (action==='hide')   { await fetch(`${GV}/${comment_id}`,{method:'POST',body:new URLSearchParams({access_token:token,is_hidden:'true'})}); setStore(store.comments,uid,comments.map(c=>c.id===comment_id?{...c,status:'hidden'}:c)); return ok(res,{success:true}); }
          if (action==='delete') { await fetch(`${GV}/${comment_id}?access_token=${token}`,{method:'DELETE'}); setStore(store.comments,uid,comments.map(c=>c.id===comment_id?{...c,status:'deleted'}:c)); return ok(res,{success:true}); }
          if (action==='reply')  { await fetch(`${GV}/${comment_id}/comments`,{method:'POST',body:new URLSearchParams({access_token:token,message})}); setStore(store.comments,uid,comments.map(c=>c.id===comment_id?{...c,replied_at:new Date().toISOString()}:c)); return ok(res,{success:true}); }
          if (action==='auto_reply') {
            const c    = comments.find(x=>x.id===comment_id);
            const ak   = process.env.ANTHROPIC_API_KEY;
            let reply  = 'شكراً على تعليقك! 🙏';
            if (ak && c?.message) {
              try {
                const ar = await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':ak,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:100,messages:[{role:'user',content:`Réponse courte chaleureuse darija tunisien pour: "${c.message.slice(0,150)}". Texte UNIQUEMENT.`}]})});
                const ad = await ar.json(); reply = ad.content?.[0]?.text?.trim()||reply;
              } catch {}
            }
            await fetch(`${GV}/${comment_id}/comments`,{method:'POST',body:new URLSearchParams({access_token:token,message:reply})});
            setStore(store.comments,uid,comments.map(c=>c.id===comment_id?{...c,replied_at:new Date().toISOString(),auto_reply:reply}:c));
            return ok(res,{success:true,reply});
          }
        }
        return ok(res,{ok:true});
      }
    }

    // ── ANALYTICS ─────────────────────────────────────────────────────────────
    if (path.includes('/analytics')) {
      const pages    = getStore(store.pages, uid);
      const posts    = getStore(store.posts, uid);
      const comments = getStore(store.comments, uid);
      return ok(res, {
        pages,
        total_followers: pages.reduce((s,p)=>s+(p.followers_count||p.fan_count||0),0),
        posts_stats: { total:posts.length, published:posts.filter(p=>p.status==='published').length, pending:posts.filter(p=>(p.validation_status||p.status)==='pending').length },
        sentiment_stats: ['positive','neutral','critical','toxic'].map(s=>({sentiment:s,count:comments.filter(c=>c.sentiment===s).length})),
        last_updated: new Date().toISOString(),
      });
    }

    // ── CONTENT / AI ──────────────────────────────────────────────────────────
    if (path.includes('/content')) {
      const { theme, type, tone, context, action:act } = await parseBody(req);
      const ak = process.env.ANTHROPIC_API_KEY;
      if (!ak) return fail(res, 'ANTHROPIC_API_KEY manquant dans Vercel → Settings → Environment Variables');
      const prompt = act==='suggestions'
        ? `Suggestions contenu politique tunisien "Les Libres de la Nation". JSON:\n{"trending_topics":[{"topic":"رفع الأجور","theme":"Pouvoir d'achat","score":92},{"topic":"البطالة","theme":"Chômage","score":88},{"topic":"غلاء المعيشة","theme":"Vie chère","score":85}],"hashtags_trending":["#تونس","#ليبرانيشن","#الشباب_التونسي","#حرية_التعبير"],"content_ideas":[{"title":"قارن ميزانيتك","theme":"Pouvoir d'achat","type":"image","viral_score":91},{"title":"شهادة شاب عاطل","theme":"Chômage","type":"video","viral_score":87}],"best_times":[{"day":"Vendredi","time":"20:00"}]}`
        : `Expert communication politique tunisienne. Post ${type||'text'} en darija pour "Les Libres de la Nation" sur "${theme||'Général'}". Ton: ${tone||'engaging'}.\nJSON:\n{"hook":"النص","message":"النص","full_text":"النص الكامل","hashtags":["#تونس"],"risk_score":15,"reach_estimate":85000,"best_time":"09:00"}`;
      const r  = await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':ak,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:600,messages:[{role:'user',content:prompt}]})});
      const rd = await r.json();
      if (rd.error) return fail(res, rd.error.message);
      const text = rd.content?.[0]?.text||'';
      try { const p=JSON.parse(text.replace(/```json|```/g,'').trim()); return ok(res, act==='suggestions'?{suggestions:p}:{content:p}); }
      catch { return ok(res, act==='suggestions'?{suggestions:{}}:{content:{full_text:text,hashtags:[]}}); }
    }

    // ── ADS ────────────────────────────────────────────────────────────────────
    if (path.includes('/ads')) {
      if (req.method === 'GET') return ok(res, { campaigns:getStore(store.ads,uid) });
      if (req.method === 'POST') {
        const { action, campaign_id, name, platform, objective, daily_budget, status } = await parseBody(req);
        const ads = getStore(store.ads, uid);
        if (action==='create') {
          const ad = { id:crypto.randomUUID(), name, platform:platform||'meta', objective:objective||'engagement', daily_budget:daily_budget||0, status:'draft', spent:0, clicks:0, conversions:0, created_at:new Date().toISOString() };
          setStore(store.ads,uid,[ad,...ads]); return ok(res,{campaign:ad},201);
        }
        if (action==='update_status'&&campaign_id) {
          const updated=ads.map(a=>a.id===campaign_id?{...a,status}:a); setStore(store.ads,uid,updated); return ok(res,{campaign:updated.find(a=>a.id===campaign_id)});
        }
        if (action==='delete'&&campaign_id) { setStore(store.ads,uid,ads.filter(a=>a.id!==campaign_id)); return ok(res,{success:true}); }
      }
    }

    fail(res, 'Route introuvable', 404);

  } catch(e) {
    console.error('[data]', e.message);
    fail(res, e.message, 500);
  }
}
