import React from 'react';

export const fmt = n => n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(0)+'K':String(n||0);

export const SC  = {positive:'#00E676',neutral:'#00E5FF',critical:'#FF8C00',toxic:'#FF2D78'};
export const SB  = {positive:'rgba(0,230,118,.12)',neutral:'rgba(0,229,255,.12)',critical:'rgba(255,140,0,.12)',toxic:'rgba(255,45,120,.12)'};
export const SE  = {positive:'😊',neutral:'😐',critical:'😤',toxic:'🤬'};
export const STC = {pending:'#FFD600',approved:'#00E5FF',published:'#00E676',rejected:'#FF2D78',failed:'#FF2D78',active:'#00E676',error:'#FF2D78',draft:'#4A5568'};
export const TC  = {
  "Pouvoir d'achat":'#FFD600','Inflation & Prix':'#FF8C00','Chômage des jeunes':'#00E5FF',
  'Salaire minimum':'#00E676','Économie & Croissance':'#2979FF','Santé publique':'#00E676',
  'Éducation & Université':'#7C3AED','Corruption & Justice':'#FF2D78','Libertés civiles':'#AA00FF',
  'Environnement & Climat':'#00E676','Sécurité nationale':'#FF8C00','Jeunesse & Avenir':'#00E5FF',
};
export const TI = {text:'📝',image:'🖼',video:'🎬',carousel:'🎠',reel:'📱',story:'⭕'};

// ─── Real social SVG logos ────────────────────────────────────────────────────
export const SocialLogo = ({ platform, size=16 }) => {
  const logos = {
    facebook:(<svg width={size} height={size} viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>),
    instagram:(<svg width={size} height={size} viewBox="0 0 24 24"><defs><linearGradient id="ig" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#FFDC80"/><stop offset="25%" stopColor="#FCAF45"/><stop offset="50%" stopColor="#F77737"/><stop offset="75%" stopColor="#F56040"/><stop offset="100%" stopColor="#C13584"/></linearGradient></defs><path fill="url(#ig)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>),
    youtube:(<svg width={size} height={size} viewBox="0 0 24 24" fill="#FF0000"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>),
    tiktok:(<svg width={size} height={size} viewBox="0 0 24 24"><path fill="#69C9D0" d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.37 6.37 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34l-.01-8.59a8.27 8.27 0 004.84 1.55V4.83a4.85 4.85 0 01-1.06-.14z"/></svg>),
    linkedin:(<svg width={size} height={size} viewBox="0 0 24 24" fill="#0A66C2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>),
    twitter:(<svg width={size} height={size} viewBox="0 0 24 24" fill="#fff"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>),
    meta:(<svg width={size} height={size} viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>),
  };
  return logos[platform]||<span style={{fontSize:size*.8}}>{platform[0].toUpperCase()}</span>;
};

// ─── Platform badge ───────────────────────────────────────────────────────────
export const PB = ({ p }) => {
  const cfg={
    facebook:{bg:'rgba(24,119,242,.18)',color:'#1877F2'},
    instagram:{bg:'rgba(225,48,108,.18)',color:'#E1306C'},
    youtube:{bg:'rgba(255,0,0,.18)',color:'#FF0000'},
    tiktok:{bg:'rgba(105,201,208,.18)',color:'#69C9D0'},
    linkedin:{bg:'rgba(10,102,194,.18)',color:'#0A66C2'},
    twitter:{bg:'rgba(255,255,255,.1)',color:'#fff'},
    meta:{bg:'rgba(24,119,242,.18)',color:'#1877F2'},
  };
  const c=cfg[p]||{bg:'rgba(255,255,255,.1)',color:'#fff'};
  return (
    <span style={{display:'inline-flex',alignItems:'center',gap:5,fontSize:10,fontWeight:700,
      padding:'3px 9px',borderRadius:5,background:c.bg,color:c.color,
      border:`1px solid ${c.color}33`,flexShrink:0}}>
      <SocialLogo platform={p} size={11}/>{p}
    </span>
  );
};

// ─── Spinner ──────────────────────────────────────────────────────────────────
export const Spin = ({size=20,color='#00E5FF'}) => (
  <div style={{width:size,height:size,borderRadius:'50%',border:`2px solid ${color}30`,
    borderTopColor:color,animation:'spin .7s linear infinite',flexShrink:0}}/>
);

// ─── Button — neon style matching image ──────────────────────────────────────
export const Btn = ({children,v='primary',size='md',onClick,disabled,icon,style={},type='button'}) => {
  const vs={
    primary:{background:'linear-gradient(135deg,#00E5FF,#7C3AED)',color:'#fff',border:'none',
      boxShadow:'0 4px 18px rgba(0,229,255,.35)'},
    ghost:{background:'transparent',color:'var(--dim)',border:'1px solid var(--border)'},
    danger:{background:'rgba(255,45,120,.15)',color:'#FF2D78',border:'1px solid rgba(255,45,120,.35)'},
    success:{background:'rgba(0,230,118,.15)',color:'#00E676',border:'1px solid rgba(0,230,118,.35)'},
    blue:{background:'rgba(41,121,255,.15)',color:'#2979FF',border:'1px solid rgba(41,121,255,.35)'},
    gold:{background:'rgba(255,214,0,.15)',color:'#FFD600',border:'1px solid rgba(255,214,0,.35)'},
    cyan:{background:'rgba(0,229,255,.15)',color:'#00E5FF',border:'1px solid rgba(0,229,255,.35)'},
  };
  const ss={
    sm:{fontSize:11,padding:'5px 13px',borderRadius:7},
    md:{fontSize:13,padding:'9px 19px',borderRadius:10},
    lg:{fontSize:14,padding:'12px 28px',borderRadius:11},
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      style={{...vs[v]||vs.ghost,...ss[size]||ss.md,fontFamily:'var(--font)',fontWeight:600,
        cursor:disabled?'not-allowed':'pointer',display:'inline-flex',alignItems:'center',gap:7,
        opacity:disabled?.45:1,transition:'all .2s',whiteSpace:'nowrap',letterSpacing:'.01em',...style}}>
      {icon&&<span style={{fontSize:'1.1em',lineHeight:1,display:'flex'}}>{icon}</span>}
      {children}
    </button>
  );
};

// ─── Card — glassmorphism dark panel like image ───────────────────────────────
export const Card = ({children,style={},glow=null}) => (
  <div style={{
    background:'rgba(19,21,46,.8)',
    backdropFilter:'blur(20px)',
    border:'1px solid rgba(255,255,255,.07)',
    borderRadius:'var(--r)',
    boxShadow: glow
      ? `0 0 30px ${glow}30, 0 4px 24px rgba(0,0,0,.4)`
      : '0 4px 24px rgba(0,0,0,.35)',
    ...style
  }}>{children}</div>
);

// ─── Badge ────────────────────────────────────────────────────────────────────
export const Badge = ({label,color,bg}) => (
  <span style={{fontSize:10,fontWeight:700,letterSpacing:'.04em',textTransform:'uppercase',
    color,background:bg||color+'20',padding:'3px 8px',borderRadius:5,
    fontFamily:'var(--mono)',flexShrink:0,border:`1px solid ${color}35`}}>
    {label}
  </span>
);

// ─── Status dot ───────────────────────────────────────────────────────────────
export const Dot = ({status}) => (
  <span style={{width:7,height:7,borderRadius:'50%',background:STC[status]||'var(--muted)',
    display:'inline-block',flexShrink:0,
    boxShadow:status==='active'?`0 0 8px ${STC[status]}, 0 0 3px ${STC[status]}`:'none',
    animation:status==='active'?'pulse 2s ease infinite':'none'}}/>
);

// ─── Circular progress (like the 75%/50% circles in image) ───────────────────
export const CircleProgress = ({value,max,color='#00E5FF',size=100,label,sub}) => {
  const r   = (size-12)/2;
  const circ = 2*Math.PI*r;
  const dash = (value/max)*circ;
  return (
    <div style={{position:'relative',width:size,height:size,flexShrink:0}}>
      <svg width={size} height={size} style={{transform:'rotate(-90deg)'}}>
        {/* Track */}
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke="rgba(255,255,255,.07)" strokeWidth={8}/>
        {/* Progress */}
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth={8} strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{filter:`drop-shadow(0 0 6px ${color})`}}/>
      </svg>
      <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',
        alignItems:'center',justifyContent:'center',textAlign:'center'}}>
        <div style={{fontSize:size*.2,fontWeight:900,color,lineHeight:1,
          textShadow:`0 0 15px ${color}80`}}>{value}%</div>
        {sub&&<div style={{fontSize:size*.09,color:'var(--muted)',marginTop:2}}>{sub}</div>}
      </div>
    </div>
  );
};

// ─── Bar chart (like chart 03 in image) ──────────────────────────────────────
export const MiniBarChart = ({data,height=80}) => {
  const max = Math.max(...data.map(d=>Math.max(d.a||0,d.b||0)));
  return (
    <div style={{display:'flex',gap:3,alignItems:'flex-end',height,padding:'0 4px'}}>
      {data.map((d,i)=>(
        <div key={i} style={{flex:1,display:'flex',gap:1,alignItems:'flex-end',height:'100%'}}>
          <div style={{flex:1,height:`${((d.a||0)/max)*100}%`,minHeight:2,
            background:'linear-gradient(to top,#00E5FF,#2979FF)',borderRadius:'2px 2px 0 0',
            boxShadow:'0 0 6px rgba(0,229,255,.5)',animation:'barUp .6s ease both',
            animationDelay:`${i*.05}s`}}/>
          {d.b!==undefined&&<div style={{flex:1,height:`${(d.b/max)*100}%`,minHeight:2,
            background:'linear-gradient(to top,#FF2D78,#FF8C00)',borderRadius:'2px 2px 0 0',
            boxShadow:'0 0 6px rgba(255,45,120,.5)',animation:'barUp .6s ease both',
            animationDelay:`${i*.05+.1}s`}}/>}
        </div>
      ))}
    </div>
  );
};

// ─── Horizontal bar (like the 70%/45% bars in image) ─────────────────────────
export const HBar = ({label,value,color,index=0}) => {
  const colors=['linear-gradient(to right,#FF2D78,#FF8C00)',
    'linear-gradient(to right,#00E5FF,#2979FF)',
    'linear-gradient(to right,#7C3AED,#AA00FF)',
    'linear-gradient(to right,#FFD600,#FF8C00)',
    'linear-gradient(to right,#00E676,#00E5FF)'];
  const c = color||colors[index%colors.length];
  return (
    <div style={{marginBottom:10}}>
      <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}>
        <span style={{fontSize:12,color:'var(--dim)',fontWeight:500}}>{label}</span>
        <span style={{fontSize:12,fontWeight:800,color:'var(--text)',fontFamily:'var(--mono)'}}>{value}%</span>
      </div>
      <div style={{height:5,background:'rgba(255,255,255,.06)',borderRadius:4,overflow:'hidden'}}>
        <div style={{height:'100%',width:`${value}%`,background:c,borderRadius:4,
          boxShadow:`0 0 8px ${color||'rgba(0,229,255,.6)'}`,
          transition:'width .8s cubic-bezier(.16,1,.3,1)'}}/>
      </div>
    </div>
  );
};

// ─── Metric card — matching numbered panels from image ────────────────────────
export const Metric = ({label,value,sub,icon,color='#00E5FF',loading,index}) => {
  const glows=['rgba(0,229,255,.15)','rgba(255,45,120,.15)','rgba(124,58,237,.15)','rgba(0,230,118,.15)'];
  const glow = glows[index%4]||glows[0];
  return (
    <Card style={{padding:'20px 22px',position:'relative',overflow:'hidden'}} glow={color}>
      {/* Background glow orb */}
      <div style={{position:'absolute',top:-30,right:-30,width:100,height:100,
        borderRadius:'50%',background:color,opacity:.08,filter:'blur(25px)',pointerEvents:'none'}}/>
      {/* Corner number indicator */}
      {index!==undefined&&<div style={{position:'absolute',top:12,right:14,
        fontSize:10,fontWeight:800,color:color,opacity:.4,fontFamily:'var(--mono)'}}>
        {String(index+1).padStart(2,'0')}
      </div>}
      {loading
        ?<><div className="skeleton" style={{height:11,width:70,marginBottom:12}}/><div className="skeleton" style={{height:28,width:60}}/></>
        :<>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
            <div style={{fontSize:11,color:'var(--muted)',textTransform:'uppercase',letterSpacing:'.09em',fontWeight:600}}>{label}</div>
            {icon&&<span style={{fontSize:20,filter:`drop-shadow(0 0 6px ${color})`}}>{icon}</span>}
          </div>
          <div style={{fontSize:28,fontWeight:900,color,lineHeight:1,letterSpacing:'-.02em',
            textShadow:`0 0 20px ${color}50`}}>{value}</div>
          {sub&&<div style={{fontSize:11,color:'var(--muted)',marginTop:7}}>{sub}</div>}
        </>
      }
    </Card>
  );
};

// ─── Empty ────────────────────────────────────────────────────────────────────
export const Empty = ({icon='◎',message,action}) => (
  <div style={{textAlign:'center',padding:'55px 20px',color:'var(--muted)'}}>
    <div style={{fontSize:42,marginBottom:14,opacity:.25}}>{icon}</div>
    <p style={{fontSize:13,marginBottom:action?18:0,lineHeight:1.6}}>{message}</p>
    {action}
  </div>
);

// ─── Arabic text ──────────────────────────────────────────────────────────────
export const AR = ({children,style={}}) => (
  <p style={{fontFamily:'var(--arabic)',direction:'rtl',textAlign:'right',lineHeight:1.9,...style}}>{children}</p>
);

// ─── Modal ────────────────────────────────────────────────────────────────────
export const Modal = ({children,onClose,title,width=520}) => (
  <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(4,5,20,.9)',
    backdropFilter:'blur(16px)',zIndex:1100,display:'flex',alignItems:'center',
    justifyContent:'center',padding:16}}>
    <div onClick={e=>e.stopPropagation()} style={{width:'100%',maxWidth:width,
      background:'rgba(19,21,46,.95)',border:'1px solid rgba(0,229,255,.2)',
      borderRadius:18,maxHeight:'92vh',overflowY:'auto',
      animation:'fadeUp .25s cubic-bezier(.16,1,.3,1)',
      boxShadow:'0 25px 60px rgba(0,0,0,.7), 0 0 0 1px rgba(0,229,255,.1), 0 0 40px rgba(0,229,255,.05)'}}>
      {title&&(
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',
          padding:'18px 22px',borderBottom:'1px solid rgba(255,255,255,.06)',
          background:'linear-gradient(to right,rgba(0,229,255,.06),transparent)'}}>
          <h2 style={{fontSize:15,fontWeight:700,background:'linear-gradient(135deg,#00E5FF,#7C3AED)',
            WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>{title}</h2>
          <button onClick={onClose} style={{background:'rgba(255,255,255,.06)',border:'1px solid var(--border)',
            color:'var(--muted)',fontSize:15,cursor:'pointer',width:28,height:28,
            borderRadius:7,display:'flex',alignItems:'center',justifyContent:'center'}}>✕</button>
        </div>
      )}
      <div style={{padding:22}}>{children}</div>
    </div>
  </div>
);

// ─── Toast ────────────────────────────────────────────────────────────────────
export function useToast() {
  const [toasts,setToasts] = React.useState([]);
  const add = React.useCallback((msg,type='success') => {
    const id=Date.now();
    setToasts(t=>[...t,{id,msg,type}]);
    setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),4500);
  },[]);
  const dismiss = id=>setToasts(t=>t.filter(x=>x.id!==id));
  return {toasts,add,dismiss};
}

export function Toasts({toasts,dismiss}) {
  if (!toasts.length) return null;
  const col={success:'#00E676',error:'#FF2D78',warning:'#FF8C00'};
  return (
    <div style={{position:'fixed',bottom:24,right:24,zIndex:9999,
      display:'flex',flexDirection:'column',gap:10,pointerEvents:'none'}}>
      {toasts.map(t=>(
        <div key={t.id} style={{pointerEvents:'auto',padding:'13px 16px',
          borderRadius:12,background:'rgba(13,14,42,.95)',
          border:`1px solid ${col[t.type]||col.success}40`,
          borderLeft:`3px solid ${col[t.type]||col.success}`,
          boxShadow:`0 8px 32px rgba(0,0,0,.7), 0 0 20px ${col[t.type]||col.success}20`,
          display:'flex',gap:10,minWidth:260,maxWidth:360,
          animation:'fadeUp .25s cubic-bezier(.16,1,.3,1)',
          backdropFilter:'blur(20px)'}}>
          <span style={{width:20,height:20,borderRadius:'50%',
            background:col[t.type]||col.success,color:'#000',fontSize:10,
            fontWeight:800,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
            {t.type==='error'?'✕':t.type==='warning'?'⚠':'✓'}
          </span>
          <span style={{fontSize:13,color:'var(--text)',flex:1,lineHeight:1.5}}>{t.msg}</span>
          <button onClick={()=>dismiss(t.id)} style={{background:'none',border:'none',
            color:'var(--muted)',fontSize:14,cursor:'pointer',padding:0,flexShrink:0}}>✕</button>
        </div>
      ))}
    </div>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────────────────
export const ProgressBar = ({value,max,color='#00E5FF'}) => (
  <div style={{height:4,background:'rgba(255,255,255,.07)',borderRadius:4,overflow:'hidden'}}>
    <div style={{height:'100%',width:`${Math.min(100,Math.round(value/max*100))}%`,
      background:`linear-gradient(to right,${color},${color}99)`,borderRadius:4,
      boxShadow:`0 0 8px ${color}`,transition:'width .5s ease'}}/>
  </div>
);
