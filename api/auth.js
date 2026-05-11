// api/auth.js — Login avec compte admin via variables Vercel
// Aucune DB, aucun webhook externe requis
// Compte admin défini dans Vercel → Settings → Environment Variables
import crypto from 'crypto';
import { jwtSign, jwtVerify, hashPwd, ok, fail, cors, parseBody } from './_lib.js';

const GV = `https://graph.facebook.com/${process.env.META_GRAPH_VERSION || 'v18.0'}`;

// Compte admin par défaut — peut être surchargé via variables Vercel:
// ADMIN_EMAIL, ADMIN_PASSWORD_HASH (générer avec hashPwd)
// Si non défini: admin@libranation.tn / LibraNation2024!
function getAdminAccount() {
  return {
    id:            process.env.ADMIN_ID    || 'admin-libranation-001',
    email:         process.env.ADMIN_EMAIL || 'admin@libranation.tn',
    name:          process.env.ADMIN_NAME  || 'Admin LLN',
    role:          'super_admin',
    // Hash de 'LibraNation2024!' avec salt 'lln-salt'
    password_hash: process.env.ADMIN_PASSWORD_HASH || 'f6788648fda8a1135c16fb58126833335ff19f0c0c111ae4f24f9025072cb2a0',
  };
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') { cors(res); return res.status(204).end(); }

  const url    = new URL(req.url, `https://${req.headers.host}`);
  const action = url.searchParams.get('action') || '';

  try {

    // ── GET ?action=me ────────────────────────────────────────────────────────
    if (req.method === 'GET' && action === 'me') {
      const auth = req.headers.authorization || '';
      if (!auth.startsWith('Bearer ')) return fail(res, 'Non authentifié', 401);
      const payload = jwtVerify(auth.slice(7));
      if (!payload) return fail(res, 'Token invalide ou expiré', 401);
      const admin = getAdminAccount();
      return ok(res, {
        user: {
          id:    payload.userId,
          email: payload.email  || admin.email,
          name:  payload.name   || admin.name,
          role:  payload.role   || admin.role,
        }
      });
    }

    // ── GET ?action=meta-url ──────────────────────────────────────────────────
    if (req.method === 'GET' && action === 'meta-url') {
      const auth = req.headers.authorization || '';
      if (!auth.startsWith('Bearer ')) return fail(res, 'Non authentifié', 401);
      const payload = jwtVerify(auth.slice(7));
      if (!payload) return fail(res, 'Non authentifié', 401);
      const appId    = process.env.META_APP_ID;
      const redirect = process.env.META_REDIRECT_URI || `https://${req.headers.host}/api/auth?action=meta-callback`;
      if (!appId) return fail(res, 'META_APP_ID manquant dans Vercel → Settings');
      const state = jwtSign({ userId: payload.userId, purpose: 'oauth' }, 0.17);
      const p = new URLSearchParams({
        client_id: appId, redirect_uri: redirect,
        scope: 'pages_show_list,pages_read_engagement,pages_manage_posts,pages_manage_engagement,pages_read_user_content,read_insights',
        response_type: 'code', state,
      });
      return ok(res, { oauth_url: `https://www.facebook.com/dialog/oauth?${p}` });
    }

    // ── GET ?action=meta-callback ─────────────────────────────────────────────
    if (req.method === 'GET' && action === 'meta-callback') {
      const q     = Object.fromEntries(url.searchParams);
      const front = process.env.FRONTEND_URL || `https://${req.headers.host}`;
      if (q.error) return res.redirect(302, `${front}/settings?error=${encodeURIComponent(q.error)}`);
      const statePayload = jwtVerify(q.state || '');
      if (!statePayload || statePayload.purpose !== 'oauth')
        return res.redirect(302, `${front}/settings?error=invalid_state`);
      try {
        const appId     = process.env.META_APP_ID;
        const appSecret = process.env.META_APP_SECRET;
        const redirect  = process.env.META_REDIRECT_URI || `https://${req.headers.host}/api/auth?action=meta-callback`;
        const tr = await fetch(`${GV}/oauth/access_token?client_id=${appId}&client_secret=${appSecret}&redirect_uri=${encodeURIComponent(redirect)}&code=${q.code}`);
        const td = await tr.json();
        if (td.error) throw new Error(td.error.message);
        const lr = await fetch(`${GV}/oauth/access_token?grant_type=fb_exchange_token&client_id=${appId}&client_secret=${appSecret}&fb_exchange_token=${td.access_token}`);
        const ld = await lr.json();
        if (ld.error) throw new Error(ld.error.message);
        // Stocker le token dans une variable d'environnement n'est pas possible dynamiquement
        // On redirige avec le token en paramètre pour stockage localStorage côté frontend
        const pr = await fetch(`${GV}/me/accounts?access_token=${ld.access_token}&fields=id,name,category,fan_count,followers_count,picture{url},access_token&limit=30`);
        const pd = await pr.json();
        const pagesJson = encodeURIComponent(JSON.stringify((pd.data||[]).map(p=>({
          page_id:p.id, page_name:p.name, category:p.category||'',
          fan_count:p.fan_count||0, followers_count:p.followers_count||0,
          picture_url:p.picture?.data?.url||'', access_token:p.access_token, status:'active'
        }))));
        return res.redirect(302, `${front}/settings?success=meta&pages=${pd.data?.length||0}&token=${encodeURIComponent(ld.access_token)}&pages_data=${pagesJson}`);
      } catch(e) {
        return res.redirect(302, `${front}/settings?error=${encodeURIComponent(e.message)}`);
      }
    }

    // ── POST — Login ──────────────────────────────────────────────────────────
    if (req.method === 'POST') {
      const b = await parseBody(req);
      const { email, password } = b;

      if (!email || !password) return fail(res, 'Email et mot de passe requis');

      const admin = getAdminAccount();

      // Vérification email
      if (email.toLowerCase().trim() !== admin.email.toLowerCase().trim())
        return fail(res, 'Identifiants incorrects', 401);

      // Vérification mot de passe
      const inputHash = hashPwd(password);
      if (inputHash !== admin.password_hash)
        return fail(res, 'Identifiants incorrects', 401);

      // Login OK — émettre JWT
      const token = jwtSign({
        userId: admin.id,
        email:  admin.email,
        name:   admin.name,
        role:   admin.role,
      });

      return ok(res, {
        user: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
        token,
      });
    }

    fail(res, 'Method not allowed', 405);

  } catch(e) {
    console.error('[auth]', e.message);
    fail(res, e.message, 500);
  }
}
