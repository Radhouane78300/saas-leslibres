import React from 'react';
import { NavLink, useLocation, Outlet } from 'react-router-dom';
import { useStore } from '../lib/store.js';
import { Dot, SocialLogo } from './UI.jsx';

const NAV = [
  { to:'/',           label:'Dashboard',           icon:'▦' },
  { to:'/agenda',     label:'Agenda',              icon:'◫', badge:false },
  { to:'/content',    label:'Contenus',            icon:'✦', badge:true },
  { to:'/comments',   label:'Commentaires',        icon:'◎' },
  { to:'/analytics',  label:'Analyse',             icon:'◉' },
  { to:'/benchmark',  label:'Veille politique',    icon:'◇' },
  { to:'/ads',        label:'Ads Engine',          icon:'◈' },
  { to:'/recruitment',label:'Recrutement',         icon:'◍' },
  { to:'/settings',   label:'Paramètres',          icon:'⚙' },
];

const PLATFORMS = ['facebook','instagram','youtube','tiktok'];

function Sidebar({ onClose }) {
  const { user, logout, posts } = useStore(s=>({user:s.user,logout:s.logout,posts:s.posts}));
  const loc     = useLocation();
  const pending = posts.filter(p=>(p.validation_status||p.status)==='pending').length;

  return (
    <aside style={{ width:238, flexShrink:0, height:'100vh', position:'sticky', top:0, zIndex:60,
      background:'rgba(13,14,42,.95)', backdropFilter:'blur(20px)',
      borderRight:'1px solid rgba(255,255,255,.06)',
      display:'flex', flexDirection:'column',
      boxShadow:'4px 0 30px rgba(0,0,0,.5)' }}>

      {/* Logo */}
      <div style={{ padding:'22px 18px 18px', borderBottom:'1px solid rgba(255,255,255,.06)',
        display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          {/* Lightning bolt logo */}
          <div style={{ width:40, height:40, borderRadius:12, flexShrink:0, position:'relative',
            background:'linear-gradient(135deg,#00E5FF,#7C3AED)',
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 0 20px rgba(0,229,255,.5), 0 0 40px rgba(124,58,237,.3)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#fff"/>
            </svg>
            {/* Animated ring */}
            <div style={{ position:'absolute', inset:-2, borderRadius:14,
              border:'1px solid rgba(0,229,255,.4)', animation:'pulse 2s ease infinite' }}/>
          </div>
          <div>
            <div style={{ fontSize:14, fontWeight:900, letterSpacing:'-.02em',
              background:'linear-gradient(135deg,#00E5FF,#7C3AED)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
              Les Libres
            </div>
            <div style={{ fontSize:9, color:'rgba(0,229,255,.5)', letterSpacing:'.12em',
              textTransform:'uppercase', marginTop:1, fontWeight:600 }}>Marketing · AI</div>
          </div>
        </div>
        {onClose&&<button onClick={onClose} style={{background:'none',border:'none',
          color:'var(--muted)',fontSize:17,cursor:'pointer'}}>✕</button>}
      </div>

      {/* Platform status */}
      <div style={{ padding:'12px 16px', borderBottom:'1px solid rgba(255,255,255,.05)' }}>
        <div style={{ fontSize:9, color:'var(--muted)', fontWeight:700, textTransform:'uppercase',
          letterSpacing:'.1em', marginBottom:9 }}>Réseaux connectés</div>
        <div style={{ display:'flex', gap:7 }}>
          {PLATFORMS.map(p => {
            const colors={facebook:'#1877F2',instagram:'#E1306C',youtube:'#FF0000',tiktok:'#69C9D0'};
            const c = colors[p];
            return (
              <div key={p} title={p} style={{ width:28, height:28, borderRadius:8, flexShrink:0,
                background: p==='instagram'
                  ? 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#bc1888)'
                  : `${c}22`,
                border:`1px solid ${c}44`,
                display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow:`0 0 8px ${c}30`, cursor:'pointer', transition:'all .2s' }}
                onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.15)'; e.currentTarget.style.boxShadow=`0 0 15px ${c}60`;}}
                onMouseLeave={e=>{e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.boxShadow=`0 0 8px ${c}30`;}}>
                <SocialLogo platform={p} size={14}/>
              </div>
            );
          })}
          <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'flex-end' }}>
            <div style={{ width:7, height:7, borderRadius:'50%', background:'#00E676',
              boxShadow:'0 0 8px #00E676, 0 0 4px #00E676', animation:'pulse 2s ease infinite' }}/>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex:1, padding:'10px 10px', display:'flex', flexDirection:'column',
        gap:2, overflowY:'auto' }}>
        {NAV.map(item => {
          const active = item.to==='/' ? loc.pathname==='/' : loc.pathname.startsWith(item.to);
          return (
            <NavLink key={item.to} to={item.to} onClick={onClose} style={{
              display:'flex', alignItems:'center', gap:10, padding:'9px 13px',
              borderRadius:10, fontSize:12.5, fontWeight:active?700:400,
              textDecoration:'none', transition:'all .18s', position:'relative',
              background: active ? 'linear-gradient(135deg,rgba(0,229,255,.15),rgba(124,58,237,.1))' : 'transparent',
              color: active ? '#fff' : 'rgba(136,146,176,.8)',
              border: active ? '1px solid rgba(0,229,255,.2)' : '1px solid transparent',
            }}>
              {/* Left neon bar */}
              {active && (
                <div style={{ position:'absolute', left:0, top:'50%', transform:'translateY(-50%)',
                  width:3, height:'55%', borderRadius:'0 3px 3px 0',
                  background:'linear-gradient(to bottom,#00E5FF,#7C3AED)',
                  boxShadow:'0 0 8px #00E5FF, 0 0 4px #7C3AED' }}/>
              )}
              <span style={{ fontSize:15, opacity:active?1:.5,
                color: active ? '#00E5FF' : 'inherit',
                filter: active ? 'drop-shadow(0 0 4px #00E5FF)' : 'none',
                transition:'all .18s' }}>
                {item.icon}
              </span>
              <span style={{ flex:1 }}>{item.label}</span>
              {item.badge && pending > 0 && (
                <span style={{ fontSize:9, fontWeight:800, background:'#FF2D78',
                  color:'#fff', borderRadius:20, padding:'1px 6px', minWidth:18, textAlign:'center',
                  boxShadow:'0 0 8px rgba(255,45,120,.7)' }}>
                  {pending}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding:'14px 14px', borderTop:'1px solid rgba(255,255,255,.05)',
        background:'linear-gradient(to top,rgba(0,229,255,.04),transparent)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:'50%', flexShrink:0,
            background:'linear-gradient(135deg,#00E5FF,#7C3AED)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:12, fontWeight:800, color:'#fff',
            boxShadow:'0 0 12px rgba(0,229,255,.5)' }}>
            {user?.name?.[0]?.toUpperCase()||'A'}
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:12, fontWeight:600, overflow:'hidden',
              textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{user?.name||'Admin'}</div>
            <div style={{ fontSize:9, color:'rgba(0,229,255,.6)', display:'flex',
              alignItems:'center', gap:4, marginTop:1 }}>
              <Dot status="active"/>
              <span style={{ letterSpacing:'.04em', textTransform:'uppercase', fontWeight:600 }}>En ligne</span>
            </div>
          </div>
          <button onClick={logout} style={{ background:'rgba(255,45,120,.1)',
            border:'1px solid rgba(255,45,120,.25)', color:'#FF2D78', fontSize:12,
            cursor:'pointer', width:28, height:28, borderRadius:7,
            display:'flex', alignItems:'center', justifyContent:'center',
            transition:'all .15s', boxShadow:'0 0 10px rgba(255,45,120,.1)' }}
            onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,45,120,.25)'; e.currentTarget.style.boxShadow='0 0 15px rgba(255,45,120,.4)';}}
            onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,45,120,.1)'; e.currentTarget.style.boxShadow='0 0 10px rgba(255,45,120,.1)';}}>
            ⏻
          </button>
        </div>
      </div>
    </aside>
  );
}

export default function Layout() {
  const [open, setOpen] = React.useState(false);
  const loc = useLocation();
  React.useEffect(()=>setOpen(false),[loc.pathname]);

  const currentPage = NAV.find(n => n.to==='/' ? loc.pathname==='/' : loc.pathname.startsWith(n.to));

  return (
    <div style={{ display:'flex', minHeight:'100vh' }}>
      {/* Mobile overlay */}
      {open&&(
        <div onClick={()=>setOpen(false)} style={{position:'fixed',inset:0,zIndex:200,display:'flex'}}>
          <div style={{position:'absolute',inset:0,background:'rgba(4,5,20,.85)',backdropFilter:'blur(8px)'}}/>
          <div style={{position:'relative',zIndex:1}}><Sidebar onClose={()=>setOpen(false)}/></div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="desktop-sb"><Sidebar/></div>
      <style>{`
        @media(max-width:768px){.desktop-sb{display:none!important}.mobile-btn{display:flex!important}}
        @media(min-width:769px){.mobile-btn{display:none!important}}
      `}</style>

      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0, overflow:'hidden' }}>
        {/* Topbar */}
        <header style={{ height:56, display:'flex', alignItems:'center', gap:12, padding:'0 20px',
          position:'sticky', top:0, zIndex:50,
          background:'rgba(13,14,42,.92)', backdropFilter:'blur(20px)',
          borderBottom:'1px solid rgba(255,255,255,.05)',
          boxShadow:'0 1px 20px rgba(0,0,0,.4)' }}>

          <button className="mobile-btn" onClick={()=>setOpen(true)}
            style={{background:'rgba(0,229,255,.1)',border:'1px solid rgba(0,229,255,.2)',
              color:'#00E5FF',fontSize:16,cursor:'pointer',width:36,height:36,
              borderRadius:9,display:'none',alignItems:'center',justifyContent:'center'}}>☰</button>

          {/* Breadcrumb */}
          <div style={{ flex:1, display:'flex', alignItems:'center', gap:7 }}>
            <span style={{ fontSize:11, color:'rgba(0,229,255,.4)', fontWeight:500,
              textTransform:'uppercase', letterSpacing:'.08em' }}>Les Libres Marketing</span>
            <span style={{ color:'rgba(255,255,255,.15)', fontSize:13 }}>›</span>
            <span style={{ fontSize:12, fontWeight:700, color:'var(--text)' }}>
              {currentPage?.label||'Dashboard'}
            </span>
          </div>

          {/* Platform quick-access */}
          <div style={{ display:'flex', gap:6, alignItems:'center' }}>
            {PLATFORMS.map(p=>{
              const colors={facebook:'#1877F2',instagram:'#E1306C',youtube:'#FF0000',tiktok:'#69C9D0'};
              const c = colors[p];
              return (
                <div key={p} style={{ width:30, height:30, borderRadius:8,
                  background: p==='instagram'
                    ? 'linear-gradient(45deg,rgba(240,148,51,.2),rgba(188,24,136,.2))'
                    : `rgba(${p==='facebook'?'24,119,242':p==='youtube'?'255,0,0':'105,201,208'},.12)`,
                  border:`1px solid ${c}30`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  cursor:'pointer', transition:'all .15s' }}
                  onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.1)'; e.currentTarget.style.boxShadow=`0 0 12px ${c}50`;}}
                  onMouseLeave={e=>{e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.boxShadow='none';}}>
                  <SocialLogo platform={p} size={14}/>
                </div>
              );
            })}

            {/* Crisis button */}
            <button style={{ display:'flex', alignItems:'center', gap:6, padding:'6px 14px',
              borderRadius:8, background:'rgba(255,45,120,.12)',
              border:'1px solid rgba(255,45,120,.3)', color:'#FF2D78',
              fontSize:11, fontWeight:700, cursor:'pointer', fontFamily:'var(--font)',
              letterSpacing:'.02em', transition:'all .2s',
              boxShadow:'0 0 12px rgba(255,45,120,.15)' }}
              onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,45,120,.25)'; e.currentTarget.style.boxShadow='0 0 20px rgba(255,45,120,.4)';}}
              onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,45,120,.12)'; e.currentTarget.style.boxShadow='0 0 12px rgba(255,45,120,.15)';}}>
              <span style={{width:6,height:6,borderRadius:'50%',background:'#FF2D78',
                animation:'pulse 1.5s ease infinite',display:'inline-block',
                boxShadow:'0 0 6px #FF2D78'}}/>
              Mode Crise
            </button>
          </div>
        </header>

        {/* Main */}
        <main style={{ flex:1, padding:'24px 22px', overflowY:'auto',
          background:'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(0,229,255,.03) 0%, transparent 60%)' }}>
          <Outlet/>
        </main>
      </div>
    </div>
  );
}
