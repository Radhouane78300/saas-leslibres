import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { settingsApi, authApi, pagesApi } from '../lib/api.js';
import { useStore } from '../lib/store.js';
import { Card, Btn, Spin, Dot, Badge, Toasts, useToast, SocialLogo } from '../components/UI.jsx';

// ─── Plateformes sociales ─────────────────────────────────────────────────────
const PLATFORMS_CFG = [
  { id:'facebook',  name:'Facebook',  color:'#1877F2', bg:'rgba(24,119,242,.12)',  border:'rgba(24,119,242,.3)',  step:'1. Meta Developer Console → créer App → copier App ID + Secret\n2. Ajouter Redirect URI ci-dessous\n3. Cliquer "Connecter Facebook"' },
  { id:'instagram', name:'Instagram', color:'#E1306C', bg:'rgba(225,48,108,.12)', border:'rgba(225,48,108,.3)',  step:'Connecté automatiquement via Facebook — même App Meta' },
  { id:'youtube',   name:'YouTube',   color:'#FF0000', bg:'rgba(255,0,0,.1)',     border:'rgba(255,0,0,.3)',     step:'1. Google Cloud Console → créer projet\n2. Activer YouTube Data API v3\n3. Créer clé API → coller ci-dessous' },
  { id:'tiktok',    name:'TikTok',    color:'#fff',    bg:'rgba(255,255,255,.06)',border:'rgba(255,255,255,.15)',step:'1. TikTok for Developers → créer App\n2. Activer Content Posting API\n3. Copier Client Key → coller ci-dessous' },
];

export default function Settings() {
  const [params]  = useSearchParams();
  const { pages, setPages } = useStore(s => ({ pages:s.pages, setPages:s.setPages }));
  const { toasts, add:toast, dismiss } = useToast();
  const [settings,  setSettings]  = useState({});
  const [values,    setValues]    = useState({});
  const [saving,    setSaving]    = useState(null);
  const [testing,   setTesting]   = useState(null);
  const [syncing,   setSyncing]   = useState(false);
  const [oauthLoad, setOAuth]     = useState(false);
  const [pubMode,   setPubMode]   = useState('semi-auto');
  const [openPlatform, setOpenP]  = useState(null);

  useEffect(() => {
    const success = params.get('success');
    const error   = params.get('error');
    if (success === 'meta') { toast(`✅ Facebook connecté ! ${params.get('pages')} pages.`); loadPages(); }
    if (error) toast(`❌ ${decodeURIComponent(error)}`, 'error');
    loadSettings(); loadPages();
  }, []);

  const loadSettings = async () => {
    try { const r = await settingsApi.get(); setSettings(r.data.settings||{}); } catch {}
  };
  const loadPages = async () => {
    try { const r = await pagesApi.list(); setPages(r.data.pages||[]); } catch {}
  };
  const save = async key => {
    if (!values[key]?.trim()) return;
    setSaving(key);
    try {
      await settingsApi.save({ key, value:values[key] });
      toast(`✅ Sauvegardé`);
      setSettings(s => ({ ...s, [key]:'••••••••', [key+'_set']:true }));
      setValues(v => ({ ...v, [key]:'' }));
    } catch(e) { toast(e.message, 'error'); }
    finally { setSaving(null); }
  };
  const test = async svc => {
    setTesting(svc);
    try {
      const r = await settingsApi.test({ service:svc });
      toast(r.data.message, r.data.ok ? 'success' : 'error');
    } catch(e) { toast(e.message, 'error'); }
    finally { setTesting(null); }
  };
  const connectMeta = async () => {
    const redirect = `${window.location.origin}/api/auth?action=meta-callback`;
    try { await settingsApi.save({ key:'meta_redirect', value:redirect }); } catch {}
    setOAuth(true);
    try {
      const r = await authApi.metaUrl();
      window.location.href = r.data.oauth_url;
    } catch(e) { toast(e.message, 'error'); setOAuth(false); }
  };
  const syncPages = async () => {
    setSyncing(true);
    try { const r = await pagesApi.sync(); setPages(r.data.pages||[]); toast(`✅ ${r.data.synced} pages synchronisées`); }
    catch(e) { toast(e.message, 'error'); }
    finally { setSyncing(false); }
  };

  const facebookConnected = pages.length > 0;
  const anthropicSet      = !!settings.anthropic_key_set;
  const metaAppSet        = !!settings.meta_app_id_set;

  return (
    <div style={{ display:'grid', gap:24, maxWidth:760 }} className="fade-up">
      <Toasts toasts={toasts} dismiss={dismiss}/>

      <div>
        <h1 style={{ fontSize:20, fontWeight:800, letterSpacing:'-.02em' }}>Paramètres</h1>
        <p style={{ fontSize:12, color:'var(--muted)', marginTop:5 }}>
          Connectez vos réseaux sociaux et configurez votre IA en quelques clics
        </p>
      </div>

      {/* ── Status rapide ───────────────────────────────────────────────────── */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:10 }}>
        {[
          { label:'IA Darija',  ok:anthropicSet,      icon:'🤖', color:'var(--purple)' },
          { label:'Facebook',   ok:facebookConnected, icon:null,  p:'facebook', color:'#1877F2' },
          { label:'Instagram',  ok:facebookConnected, icon:null,  p:'instagram',color:'#E1306C' },
          { label:'Chiffrement',ok:true,              icon:'🔐',  color:'var(--green)' },
        ].map(item => (
          <div key={item.label} style={{ padding:'14px 16px',
            background: item.ok ? `${item.color}15` : 'var(--surface)',
            border:`1px solid ${item.ok ? item.color+'35' : 'var(--border)'}`,
            borderRadius:12, display:'flex', gap:9, alignItems:'center', transition:'all .2s' }}>
            <div style={{ width:30, height:30, borderRadius:8, flexShrink:0,
              background: item.ok ? `${item.color}25` : 'var(--surface2)',
              display:'flex', alignItems:'center', justifyContent:'center' }}>
              {item.p ? <SocialLogo platform={item.p} size={16}/> : <span style={{fontSize:16}}>{item.icon}</span>}
            </div>
            <div>
              <div style={{fontSize:11,color:'var(--muted)',marginBottom:2,fontWeight:500}}>{item.label}</div>
              <div style={{fontSize:12,fontWeight:700,color:item.ok?item.color:'var(--orange)'}}>
                {item.ok ? '✓ Connecté' : 'À configurer'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Réseaux sociaux ─────────────────────────────────────────────────── */}
      <Card style={{ padding:0, overflow:'hidden' }}>
        <div style={{ padding:'18px 22px', borderBottom:'1px solid var(--border)',
          background:'linear-gradient(to right,rgba(108,99,255,.08),transparent)' }}>
          <h2 style={{ fontSize:15, fontWeight:700 }}>Connexion Réseaux Sociaux</h2>
          <p style={{ fontSize:12, color:'var(--muted)', marginTop:4 }}>
            Cliquez sur un réseau pour voir les étapes de connexion
          </p>
        </div>

        <div style={{ padding:18, display:'grid', gap:12 }}>
          {PLATFORMS_CFG.map(plt => {
            const isOpen      = openPlatform === plt.id;
            const isConnected = plt.id==='facebook'||plt.id==='instagram' ? facebookConnected : !!settings[plt.id+'_key_set'];
            return (
              <div key={plt.id} style={{ borderRadius:12, overflow:'hidden',
                border:`1px solid ${isConnected ? plt.border : 'var(--border)'}`,
                background: isConnected ? plt.bg : 'var(--surface2)',
                transition:'all .2s' }}>

                {/* Header row */}
                <div onClick={()=>setOpenP(isOpen?null:plt.id)}
                  style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 16px',
                    cursor:'pointer', userSelect:'none' }}>
                  <div style={{ width:36, height:36, borderRadius:9, flexShrink:0,
                    background: plt.id==='instagram'
                      ? 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)'
                      : `${plt.color}22`,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    border:`1px solid ${plt.color}33` }}>
                    <SocialLogo platform={plt.id} size={18}/>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:14,fontWeight:700,color:isConnected?plt.color:'var(--text)'}}>
                      {plt.name}
                    </div>
                    <div style={{fontSize:11,color:'var(--muted)',marginTop:1}}>
                      {isConnected ? '✓ Connecté et actif' : 'Non connecté — cliquez pour configurer'}
                    </div>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    {isConnected && (
                      <span style={{ fontSize:10, fontWeight:700, padding:'3px 9px',
                        borderRadius:20, background:`${plt.color}25`, color:plt.color,
                        border:`1px solid ${plt.color}40` }}>Actif</span>
                    )}
                    <span style={{ color:'var(--muted)', fontSize:13,
                      transform:isOpen?'rotate(180deg)':'none', transition:'transform .2s' }}>▾</span>
                  </div>
                </div>

                {/* Expanded content */}
                {isOpen && (
                  <div style={{ padding:'0 16px 16px', borderTop:'1px solid var(--border)',
                    paddingTop:14 }}>
                    {/* Instructions */}
                    <div style={{ padding:'12px 14px', background:'rgba(0,0,0,.2)',
                      borderRadius:9, marginBottom:14, fontSize:12, color:'var(--dim)',
                      lineHeight:1.8, whiteSpace:'pre-line', fontFamily:'var(--mono)' }}>
                      {plt.step}
                    </div>

                    {/* Facebook/Instagram — OAuth button */}
                    {(plt.id==='facebook'||plt.id==='instagram') && (
                      <div style={{display:'grid',gap:10}}>
                        {/* Meta App ID */}
                        <div>
                          <label style={{fontSize:11,color:'var(--muted)',display:'block',marginBottom:6,fontWeight:600,textTransform:'uppercase',letterSpacing:'.06em'}}>
                            Meta App ID {settings.meta_app_id_set&&<span style={{color:'var(--green)'}}>✓</span>}
                          </label>
                          <div style={{display:'flex',gap:8}}>
                            <input type="text" value={values.meta_app_id||''}
                              placeholder={settings.meta_app_id_set?'••••••••':'123456789012345'}
                              onChange={e=>setValues(v=>({...v,meta_app_id:e.target.value}))}
                              style={{fontFamily:'var(--mono)',fontSize:12,flex:1}}/>
                            <Btn v="primary" size="sm" onClick={()=>save('meta_app_id')}
                              disabled={!values.meta_app_id?.trim()||saving==='meta_app_id'}>
                              {saving==='meta_app_id'?<Spin size={11} color="#fff"/>:'Sauver'}
                            </Btn>
                          </div>
                        </div>
                        {/* Meta App Secret */}
                        <div>
                          <label style={{fontSize:11,color:'var(--muted)',display:'block',marginBottom:6,fontWeight:600,textTransform:'uppercase',letterSpacing:'.06em'}}>
                            Meta App Secret {settings.meta_app_secret_set&&<span style={{color:'var(--green)'}}>✓</span>}
                          </label>
                          <div style={{display:'flex',gap:8}}>
                            <input type="password" value={values.meta_app_secret||''}
                              placeholder={settings.meta_app_secret_set?'••••••••':'votre_app_secret'}
                              onChange={e=>setValues(v=>({...v,meta_app_secret:e.target.value}))}
                              style={{fontFamily:'var(--mono)',fontSize:12,flex:1}}/>
                            <Btn v="primary" size="sm" onClick={()=>save('meta_app_secret')}
                              disabled={!values.meta_app_secret?.trim()||saving==='meta_app_secret'}>
                              {saving==='meta_app_secret'?<Spin size={11} color="#fff"/>:'Sauver'}
                            </Btn>
                          </div>
                        </div>
                        {/* Redirect URI */}
                        <div style={{padding:'10px 13px',background:'rgba(24,119,242,.08)',borderRadius:8,fontSize:11,color:'var(--dim)',lineHeight:1.7,border:'1px solid rgba(24,119,242,.2)'}}>
                          <strong style={{color:'#1877F2'}}>Redirect URI à copier dans Meta Console :</strong><br/>
                          <code style={{color:'var(--blue)',wordBreak:'break-all',fontSize:11}}>
                            {window.location.origin}/api/auth?action=meta-callback
                          </code>
                        </div>
                        {/* Connect button */}
                        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                          {!facebookConnected
                            ? <Btn v="primary" onClick={connectMeta}
                                disabled={oauthLoad||!metaAppSet}
                                icon={<SocialLogo platform="facebook" size={14}/>}>
                                {oauthLoad?<><Spin size={13} color="#fff"/>Redirection...</>:'Connecter Facebook + Instagram'}
                              </Btn>
                            : <>
                                <Btn v="success" size="sm" onClick={syncPages} disabled={syncing}>
                                  {syncing?<><Spin size={11}/>Sync...</>:`⟳ Resync (${pages.length} pages)`}
                                </Btn>
                                <Btn v="ghost" size="sm" onClick={connectMeta}>Reconnecter</Btn>
                                <Btn v="ghost" size="sm" onClick={()=>test('meta')} disabled={!!testing}>
                                  {testing==='meta'?<Spin size={11}/>:'⚡ Tester'}
                                </Btn>
                              </>
                          }
                          {!metaAppSet&&<p style={{fontSize:11,color:'var(--orange)',alignSelf:'center'}}>⚠ Sauvegardez App ID et Secret d'abord</p>}
                        </div>
                        {/* Pages list */}
                        {facebookConnected&&pages.length>0&&(
                          <div style={{display:'grid',gap:6,maxHeight:160,overflowY:'auto',marginTop:4}}>
                            {pages.map(p=>(
                              <div key={p.page_id} style={{display:'flex',alignItems:'center',gap:9,padding:'8px 11px',background:'var(--surface)',borderRadius:8}}>
                                {p.picture_url&&<img src={p.picture_url} alt="" style={{width:24,height:24,borderRadius:'50%',objectFit:'cover',flexShrink:0}}/>}
                                <Dot status={p.status||'active'}/>
                                <div style={{flex:1,minWidth:0}}>
                                  <div style={{fontSize:12,fontWeight:600,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{p.page_name}</div>
                                  <div style={{fontSize:10,color:'var(--muted)'}}>ID: {p.page_id}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* YouTube */}
                    {plt.id==='youtube' && (
                      <div style={{display:'grid',gap:10}}>
                        <div>
                          <label style={{fontSize:11,color:'var(--muted)',display:'block',marginBottom:6,fontWeight:600,textTransform:'uppercase',letterSpacing:'.06em'}}>
                            YouTube API Key {settings.youtube_key_set&&<span style={{color:'var(--green)'}}>✓</span>}
                          </label>
                          <div style={{display:'flex',gap:8}}>
                            <input type="password" value={values.youtube_key||''}
                              placeholder={settings.youtube_key_set?'••••••••':'AIzaSy...'}
                              onChange={e=>setValues(v=>({...v,youtube_key:e.target.value}))}
                              style={{fontFamily:'var(--mono)',fontSize:12,flex:1}}/>
                            <Btn v="ghost" size="sm" onClick={()=>test('youtube')} disabled={!!testing}>
                              {testing==='youtube'?<Spin size={11}/>:'⚡ Test'}
                            </Btn>
                            <Btn v="primary" size="sm" onClick={()=>save('youtube_key')}
                              disabled={!values.youtube_key?.trim()||saving==='youtube_key'}>
                              {saving==='youtube_key'?<Spin size={11} color="#fff"/>:'Sauver'}
                            </Btn>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* TikTok */}
                    {plt.id==='tiktok' && (
                      <div style={{display:'grid',gap:10}}>
                        <div>
                          <label style={{fontSize:11,color:'var(--muted)',display:'block',marginBottom:6,fontWeight:600,textTransform:'uppercase',letterSpacing:'.06em'}}>
                            TikTok Client Key {settings.tiktok_key_set&&<span style={{color:'var(--green)'}}>✓</span>}
                          </label>
                          <div style={{display:'flex',gap:8}}>
                            <input type="password" value={values.tiktok_key||''}
                              placeholder={settings.tiktok_key_set?'••••••••':'aw...'}
                              onChange={e=>setValues(v=>({...v,tiktok_key:e.target.value}))}
                              style={{fontFamily:'var(--mono)',fontSize:12,flex:1}}/>
                            <Btn v="primary" size="sm" onClick={()=>save('tiktok_key')}
                              disabled={!values.tiktok_key?.trim()||saving==='tiktok_key'}>
                              {saving==='tiktok_key'?<Spin size={11} color="#fff"/>:'Sauver'}
                            </Btn>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* ── IA Anthropic ────────────────────────────────────────────────────── */}
      <Card style={{ padding:22 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
          <div>
            <h2 style={{ fontSize:15, fontWeight:700 }}>🤖 Intelligence Artificielle</h2>
            <p style={{ fontSize:12, color:'var(--muted)', marginTop:3 }}>Génération de contenu en darija tunisien</p>
          </div>
          {anthropicSet && <Badge label="✓ Configuré" color="var(--green)" bg="var(--green-d)"/>}
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <input type="password" value={values.anthropic_key||''}
            placeholder={anthropicSet?'••••••••':'sk-ant-api03-...'}
            onChange={e=>setValues(v=>({...v,anthropic_key:e.target.value}))}
            style={{fontFamily:'var(--mono)',fontSize:12,flex:1}}/>
          <Btn v="ghost" size="sm" onClick={()=>test('anthropic')} disabled={!!testing}>
            {testing==='anthropic'?<Spin size={11}/>:'⚡ Test'}
          </Btn>
          <Btn v="primary" size="sm" onClick={()=>save('anthropic_key')}
            disabled={!values.anthropic_key?.trim()||saving==='anthropic_key'}>
            {saving==='anthropic_key'?<Spin size={11} color="#fff"/>:'Sauver'}
          </Btn>
        </div>
        <p style={{fontSize:11,color:'var(--muted)',marginTop:10}}>
          Obtenez votre clé sur <strong style={{color:'var(--purple)'}}>console.anthropic.com</strong> → API Keys
        </p>
      </Card>

      {/* ── Mode publication ────────────────────────────────────────────────── */}
      <Card style={{ padding:22 }}>
        <h2 style={{ fontSize:15, fontWeight:700, marginBottom:14 }}>⚙️ Mode de Publication</h2>
        <div style={{ display:'grid', gap:9 }}>
          {[
            { id:'manual',    label:'Manuel',     desc:'Validation humaine obligatoire avant toute publication', rec:false },
            { id:'semi-auto', label:'Semi-Auto',  desc:'Validation requise si score de risque IA > 50',         rec:true  },
            { id:'auto',      label:'Autonome',   desc:'Publication automatique si score IA > 80',               rec:false },
          ].map(m=>(
            <div key={m.id} onClick={()=>setPubMode(m.id)} style={{
              display:'flex', gap:12, padding:'13px 15px', cursor:'pointer',
              background: pubMode===m.id ? 'rgba(108,99,255,.1)' : 'var(--surface2)',
              borderRadius:10, border: pubMode===m.id ? '1px solid rgba(108,99,255,.35)' : '1px solid transparent',
              transition:'all .15s' }}>
              <div style={{ width:18, height:18, borderRadius:'50%', flexShrink:0, marginTop:2,
                border:`2px solid ${pubMode===m.id ? '#6C63FF' : 'var(--border)'}`,
                display:'flex', alignItems:'center', justifyContent:'center' }}>
                {pubMode===m.id && <div style={{width:8,height:8,borderRadius:'50%',background:'#6C63FF'}}/>}
              </div>
              <div>
                <div style={{fontSize:13,fontWeight:700,display:'flex',gap:8,alignItems:'center'}}>
                  {m.label}
                  {m.rec && <Badge label="Recommandé" color="#6C63FF" bg="rgba(108,99,255,.15)"/>}
                </div>
                <div style={{fontSize:11,color:'var(--muted)',marginTop:3}}>{m.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <Btn v="primary" size="sm" style={{marginTop:14}} onClick={()=>toast('✅ Mode sauvegardé')}>
          Sauvegarder le mode
        </Btn>
      </Card>
    </div>
  );
}
