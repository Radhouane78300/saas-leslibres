import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../lib/api.js';
import { useStore } from '../lib/store.js';
import { Spin, SocialLogo, CircleProgress, HBar } from '../components/UI.jsx';

const STATS = [
  { label:'Portée organique', value:75, color:'#00E5FF' },
  { label:'Engagement moyen', value:50, color:'#FF8C00' },
];
const BARS = [
  { label:'Pouvoir d\'achat', value:70, index:0 },
  { label:'Jeunesse & Avenir', value:45, index:1 },
  { label:'Santé publique',    value:87, index:2 },
  { label:'Corruption',        value:25, index:3 },
  { label:'Environnement',     value:98, index:4 },
];

export default function Login() {
  const nav     = useNavigate();
  const setAuth = useStore(s => s.setAuth);
  const [form,    setForm]    = useState({ email:'admin@libranation.tn', password:'' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
  const [mode,    setMode]    = useState('login');

  const submit = async e => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = mode==='login'
        ? await authApi.login(form)
        : await authApi.register({ ...form, name:'Admin' });
      setAuth(res.data.user, res.data.token);
      nav('/');
    } catch(err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', display:'flex', background:'var(--bg)',
      backgroundImage:'radial-gradient(ellipse 70% 60% at 20% 50%, rgba(124,58,237,.1) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 80% 30%, rgba(0,229,255,.07) 0%, transparent 55%), radial-gradient(ellipse 60% 50% at 60% 90%, rgba(255,45,120,.06) 0%, transparent 60%)' }}>

      {/* ── Left panel: infographic / charts ── */}
      <div className="login-left" style={{ flex:1, display:'flex', flexDirection:'column',
        justifyContent:'center', padding:'60px 70px', position:'relative', overflow:'hidden' }}>
        <style>{`@media(max-width:900px){.login-left{display:none!important}}`}</style>

        {/* Grid lines decoration */}
        <div style={{ position:'absolute', inset:0, pointerEvents:'none',
          backgroundImage:'linear-gradient(rgba(0,229,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,.03) 1px,transparent 1px)',
          backgroundSize:'40px 40px' }}/>

        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:50 }}>
          <div style={{ width:50, height:50, borderRadius:14,
            background:'linear-gradient(135deg,#00E5FF,#7C3AED)',
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 0 25px rgba(0,229,255,.6), 0 0 50px rgba(124,58,237,.3)' }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#fff"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize:20, fontWeight:900, letterSpacing:'-.03em',
              background:'linear-gradient(135deg,#00E5FF,#7C3AED,#FF2D78)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
              Les Libres Marketing
            </div>
            <div style={{ fontSize:10, color:'rgba(0,229,255,.5)', letterSpacing:'.12em',
              textTransform:'uppercase', marginTop:2, fontWeight:700 }}>AI Engine v5 · Tunisie</div>
          </div>
        </div>

        {/* ── Dashboard preview panels (matches image style) ── */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:18 }}>
          {/* Panel 01 — circular gauges */}
          <div style={{ background:'rgba(19,21,46,.8)', backdropFilter:'blur(16px)',
            border:'1px solid rgba(255,255,255,.07)', borderRadius:14, padding:'20px',
            boxShadow:'0 4px 24px rgba(0,0,0,.5)' }}>
            <div style={{ fontSize:9, color:'rgba(0,229,255,.5)', fontWeight:700,
              textTransform:'uppercase', letterSpacing:'.1em', marginBottom:14 }}>Performance</div>
            <div style={{ display:'flex', gap:12, alignItems:'center', justifyContent:'center' }}>
              {STATS.map(s=>(
                <div key={s.label} style={{ textAlign:'center' }}>
                  <CircleProgress value={s.value} max={100} color={s.color} size={72} sub={s.label.split(' ')[0]}/>
                  <div style={{ fontSize:10, color:'var(--muted)', marginTop:6 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Panel 02 — bar chart */}
          <div style={{ background:'rgba(19,21,46,.8)', backdropFilter:'blur(16px)',
            border:'1px solid rgba(255,255,255,.07)', borderRadius:14, padding:'20px',
            boxShadow:'0 4px 24px rgba(0,0,0,.5)' }}>
            <div style={{ fontSize:9, color:'rgba(255,45,120,.5)', fontWeight:700,
              textTransform:'uppercase', letterSpacing:'.1em', marginBottom:14 }}>Thèmes politiques</div>
            <div style={{ display:'flex', gap:3, alignItems:'flex-end', height:90 }}>
              {[65,40,80,30,90,55,70,45].map((v,i)=>(
                <div key={i} style={{ flex:1, display:'flex', flexDirection:'column',
                  gap:2, alignItems:'center', height:'100%', justifyContent:'flex-end' }}>
                  <div style={{ width:'100%', height:`${v}%`, minHeight:3, borderRadius:'3px 3px 0 0',
                    background: i%2===0
                      ? 'linear-gradient(to top,#00E5FF,#2979FF)'
                      : 'linear-gradient(to top,#FF2D78,#FF8C00)',
                    boxShadow: i%2===0
                      ? '0 0 8px rgba(0,229,255,.6)'
                      : '0 0 8px rgba(255,45,120,.6)',
                    animation:'barUp .6s ease both',
                    animationDelay:`${i*.08}s` }}/>
                </div>
              ))}
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:5 }}>
              {['01','02','03','04','05','06','07','08'].map(n=>(
                <span key={n} style={{ fontSize:8, color:'var(--muted)', fontFamily:'var(--mono)' }}>{n}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 03 — horizontal bars */}
        <div style={{ background:'rgba(19,21,46,.8)', backdropFilter:'blur(16px)',
          border:'1px solid rgba(255,255,255,.07)', borderRadius:14, padding:'20px',
          boxShadow:'0 4px 24px rgba(0,0,0,.5)', marginBottom:18 }}>
          <div style={{ fontSize:9, color:'rgba(0,229,255,.5)', fontWeight:700,
            textTransform:'uppercase', letterSpacing:'.1em', marginBottom:12 }}>Engagement par thème</div>
          {BARS.map((b,i)=><HBar key={b.label} label={b.label} value={b.value} index={i}/>)}
        </div>

        {/* Timeline row */}
        <div style={{ background:'rgba(19,21,46,.8)', backdropFilter:'blur(16px)',
          border:'1px solid rgba(255,255,255,.07)', borderRadius:14, padding:'16px 20px',
          boxShadow:'0 4px 24px rgba(0,0,0,.5)' }}>
          <div style={{ position:'relative', display:'flex', justifyContent:'space-between', alignItems:'flex-end', paddingBottom:20 }}>
            {/* Timeline line */}
            <div style={{ position:'absolute', bottom:9, left:0, right:0, height:2,
              background:'linear-gradient(to right,rgba(0,229,255,.2),rgba(124,58,237,.4),rgba(255,45,120,.2))' }}/>
            {['Facebook','Instagram','YouTube','TikTok','Données'].map((l,i)=>{
              const colors=['#1877F2','#E1306C','#FF0000','#69C9D0','#FFD600'];
              return (
                <div key={l} style={{ textAlign:'center', position:'relative' }}>
                  <div style={{ fontSize:8, color:'var(--muted)', marginBottom:8,
                    textTransform:'uppercase', letterSpacing:'.07em' }}>{l}</div>
                  <div style={{ width:14, height:14, borderRadius:'50%',
                    background:colors[i], margin:'0 auto',
                    boxShadow:`0 0 10px ${colors[i]}`, position:'relative', zIndex:1 }}/>
                </div>
              );
            })}
          </div>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            {['Réseau 1','Réseau 2','Réseau 3','Réseau 4','IA Analytics'].map(l=>(
              <div key={l} style={{ fontSize:9, color:'var(--muted)', textAlign:'center', maxWidth:70, lineHeight:1.3 }}>{l}</div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right panel: login form ── */}
      <div style={{ width:'100%', maxWidth:460, display:'flex', alignItems:'center',
        justifyContent:'center', padding:'40px 48px',
        borderLeft:'1px solid rgba(255,255,255,.05)' }}>
        <div style={{ width:'100%', animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) both' }}>

          {/* Mobile logo */}
          <div style={{ display:'flex', justifyContent:'center', marginBottom:32 }}>
            <div style={{ width:50, height:50, borderRadius:14,
              background:'linear-gradient(135deg,#00E5FF,#7C3AED)',
              display:'flex', alignItems:'center', justifyContent:'center',
              boxShadow:'0 0 25px rgba(0,229,255,.6)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#fff"/>
              </svg>
            </div>
          </div>

          <div style={{ textAlign:'center', marginBottom:32 }}>
            <h1 style={{ fontSize:26, fontWeight:900, letterSpacing:'-.03em', marginBottom:8,
              background:'linear-gradient(135deg,#fff 30%,rgba(255,255,255,.6) 100%)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
              {mode==='login' ? 'Bon retour 👋' : 'Créer un compte'}
            </h1>
            <p style={{ fontSize:13, color:'var(--dim)' }}>
              Les Libres Marketing — AI Engine
            </p>
          </div>

          {/* Mode toggle */}
          <div style={{ display:'flex', gap:4, marginBottom:26, padding:4,
            background:'rgba(19,21,46,.8)', borderRadius:12,
            border:'1px solid rgba(255,255,255,.06)' }}>
            {['login','register'].map(m=>(
              <button key={m} onClick={()=>{ setMode(m); setError(null); }} style={{
                flex:1, padding:'9px', borderRadius:9, fontSize:13, fontWeight:700,
                cursor:'pointer', fontFamily:'var(--font)', transition:'all .2s',
                background: mode===m ? 'linear-gradient(135deg,#00E5FF,#7C3AED)' : 'transparent',
                color: mode===m ? '#fff' : 'var(--dim)', border:'none',
                boxShadow: mode===m ? '0 4px 14px rgba(0,229,255,.4)' : 'none',
              }}>
                {m==='login' ? 'Connexion' : 'Inscription'}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={submit} style={{ display:'grid', gap:15 }}>
            {mode==='register' && (
              <div>
                <label style={{ fontSize:11, color:'var(--muted)', display:'block',
                  marginBottom:7, fontWeight:700, textTransform:'uppercase', letterSpacing:'.07em' }}>Nom</label>
                <input value={form.name||''} onChange={e=>setForm(f=>({...f,name:e.target.value}))}
                  placeholder="Votre nom complet"/>
              </div>
            )}

            <div>
              <label style={{ fontSize:11, color:'var(--muted)', display:'block',
                marginBottom:7, fontWeight:700, textTransform:'uppercase', letterSpacing:'.07em' }}>Email</label>
              <input type="email" required value={form.email} autoComplete="email"
                onChange={e=>setForm(f=>({...f,email:e.target.value}))}
                placeholder="admin@libranation.tn"/>
            </div>

            <div>
              <label style={{ fontSize:11, color:'var(--muted)', display:'block',
                marginBottom:7, fontWeight:700, textTransform:'uppercase', letterSpacing:'.07em' }}>Mot de passe</label>
              <input type="password" required value={form.password}
                autoComplete={mode==='login'?'current-password':'new-password'}
                onChange={e=>setForm(f=>({...f,password:e.target.value}))}
                placeholder="••••••••"/>
            </div>

            {error && (
              <div style={{ padding:'12px 14px', background:'rgba(255,45,120,.1)',
                border:'1px solid rgba(255,45,120,.35)', borderRadius:10, fontSize:13,
                color:'#FF2D78', display:'flex', gap:8, alignItems:'center',
                boxShadow:'0 0 15px rgba(255,45,120,.15)' }}>
                <span>⚠</span><span>{error}</span>
              </div>
            )}

            <button type="submit" disabled={loading} style={{ marginTop:4, padding:'14px',
              borderRadius:11, fontSize:14, fontWeight:800, cursor:loading?'not-allowed':'pointer',
              fontFamily:'var(--font)', border:'none', width:'100%', letterSpacing:'.01em',
              background: loading ? 'rgba(255,255,255,.06)' : 'linear-gradient(135deg,#00E5FF 0%,#7C3AED 50%,#FF2D78 100%)',
              color: loading ? 'var(--muted)' : '#fff',
              boxShadow: loading ? 'none' : '0 6px 24px rgba(0,229,255,.4), 0 0 40px rgba(124,58,237,.2)',
              display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              transition:'all .2s', opacity:loading?.7:1 }}>
              {loading ? <><Spin size={16} color="var(--muted)"/>Connexion...</> : mode==='login' ? '⚡ Se connecter' : '⚡ Créer le compte'}
            </button>
          </form>

          {/* Default credentials */}
          <div style={{ marginTop:22, padding:'14px 16px',
            background:'rgba(0,229,255,.06)', borderRadius:11,
            border:'1px solid rgba(0,229,255,.2)',
            boxShadow:'0 0 20px rgba(0,229,255,.05)' }}>
            <div style={{ fontSize:10, color:'rgba(0,229,255,.7)', fontWeight:800, marginBottom:9,
              textTransform:'uppercase', letterSpacing:'.08em' }}>Compte par défaut</div>
            <div style={{ display:'grid', gap:5 }}>
              {[['Email','admin@libranation.tn'],['Password','LibraNation2024!']].map(([l,v])=>(
                <div key={l} style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontSize:11, color:'var(--muted)' }}>{l}</span>
                  <code style={{ fontSize:11, color:'#00E5FF', fontFamily:'var(--mono)',
                    background:'rgba(0,229,255,.08)', padding:'2px 8px', borderRadius:5 }}>{v}</code>
                </div>
              ))}
            </div>
          </div>

          {/* Social icons row */}
          <div style={{ marginTop:22, display:'flex', justifyContent:'center', gap:10 }}>
            {['facebook','instagram','youtube','tiktok'].map(p=>{
              const colors={facebook:'#1877F2',instagram:'#E1306C',youtube:'#FF0000',tiktok:'#69C9D0'};
              return (
                <div key={p} style={{ width:32, height:32, borderRadius:9,
                  background:`rgba(${p==='facebook'?'24,119,242':p==='instagram'?'225,48,108':p==='youtube'?'255,0,0':'105,201,208'},.12)`,
                  border:`1px solid ${colors[p]}30`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transition:'all .2s', cursor:'pointer' }}
                  onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow=`0 6px 16px ${colors[p]}40`;}}
                  onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none';}}>
                  <SocialLogo platform={p} size={15}/>
                </div>
              );
            })}
          </div>

          <p style={{ textAlign:'center', fontSize:10, color:'var(--muted)', marginTop:18 }}>
            Les Libres Marketing © 2025 · Powered by AI
          </p>
        </div>
      </div>
    </div>
  );
}
