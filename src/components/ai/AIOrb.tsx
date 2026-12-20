import React, { useEffect, useId, useRef } from 'react';

interface AIOrbProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  state?: 'idle' | 'hover' | 'thinking' | 'response' | 'listening';
  className?: string;
  showOrbitalRing?: boolean;
}

export const AIOrb: React.FC<AIOrbProps> = ({size='md', state='idle', className='', showOrbitalRing=true}) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const id = useId();
  const speed = state === 'thinking' ? 30 : state === 'response' ? 24 : 15;
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, last = 0, t = 0;
    const draw = () => {
      const light = getComputedStyle(el).getPropertyValue('--orin-light').trim() === '1';
      ctx.clearRect(0,0,360,360);
      ctx.save(); ctx.beginPath(); ctx.arc(180,180,179,0,Math.PI*2); ctx.clip();
      const bg=ctx.createRadialGradient(150,130,0,180,180,190);
      bg.addColorStop(0,light?'#c1ffd8':'#00ac4b'); bg.addColorStop(.65,light?'#00d65b':'#005325'); bg.addColorStop(1,light?'#009340':'#002110');
      ctx.fillStyle=bg;ctx.fillRect(0,0,360,360);ctx.translate(180,180);
      for(let layer=0;layer<3;layer++){
        ctx.save();ctx.rotate(layer*Math.PI/3+t*.022*(layer%2?-1:1));
        for(let i=-32;i<=32;i++){
          const y=i*5.7,c=18*Math.sin(i*.19+t*.08);
          const yy=(x:number)=>x<-105+c?y:x<-65+c?y+(x+105-c)*.45:x<65-c?y+18:x<105-c?y+18-(x-65+c)*.45:y;
          ctx.beginPath();ctx.moveTo(-260,y);ctx.lineTo(-105+c,y);ctx.lineTo(-65+c,y+18);ctx.lineTo(65-c,y+18);ctx.lineTo(105-c,y);ctx.lineTo(260,y);
          ctx.strokeStyle=light?'rgba(0,65,28,.19)':'rgba(70,255,145,.24)';ctx.lineWidth=.8;ctx.stroke();
          for(let j=0;j<8;j++){
            const pos=((j*66+t*(4+(i+32)%7)*1.6*(layer%2?-1:1)+i*23)%528+528)%528-264;
            const len=7+((i+32)*13+j*7)%27;
            ctx.beginPath();ctx.moveTo(pos,yy(pos));for(let x=pos+2;x<=pos+len;x+=2)ctx.lineTo(x,yy(x));
            ctx.strokeStyle=light?(j%3===0?'rgba(0,85,35,.65)':'rgba(245,255,248,.92)'):(j%3===0?'rgba(230,255,238,.92)':'rgba(60,255,140,.82)');ctx.lineWidth=j%4===0?2.1:1.15;ctx.stroke();
          }
        }ctx.restore();
      }
      for(let r=14;r<178;r+=9){ctx.beginPath();ctx.arc(0,0,r,t*.035+r*.11,t*.035+r*.11+Math.PI*.7);ctx.strokeStyle=light?'rgba(240,255,245,.33)':'rgba(150,255,196,.31)';ctx.lineWidth=.8;ctx.stroke();}
      const shine=ctx.createRadialGradient(-45,-60,0,0,0,180);shine.addColorStop(0,light?'rgba(250,255,252,.39)':'rgba(200,255,225,.26)');shine.addColorStop(.65,'rgba(0,255,102,0)');shine.addColorStop(1,light?'rgba(0,70,25,.28)':'rgba(0,10,4,.5)');ctx.fillStyle=shine;ctx.fillRect(-180,-180,360,360);ctx.restore();
    };
    const tick=(now:number)=>{if(!last)last=now;const dt=(now-last)/1000;if(dt>=.033){last=now;if(!document.hidden){t+=Math.min(dt,.07)*speed;draw();}}frame=requestAnimationFrame(tick);};
    const start=()=>{cancelAnimationFrame(frame);last=0;draw();if(!reduced.matches && size!=='sm')frame=requestAnimationFrame(tick);};
    start();reduced.addEventListener('change',start);
    const observer=new MutationObserver(draw);observer.observe(document.documentElement,{attributes:true,attributeFilter:['class','data-theme','style']});observer.observe(document.body,{attributes:true,attributeFilter:['class','data-theme','style']});
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();reduced.removeEventListener('change',start);};
  },[speed,size]);
  return <div aria-label="ORIN intelligence core" role="img" className={`orin-orb relative aspect-square shrink-0 select-none ${{sm:'w-6',md:'w-10',lg:'w-16',xl:'w-24'}[size]} ${className}`}>
    <style>{`
      .orin-orb{--orin-ring:#00ff66;--orin-light:0}
      .light .orin-orb,[data-theme="light"] .orin-orb{--orin-ring:#00b84a;--orin-light:1}
      @keyframes orin-spin{to{transform:rotate(360deg)}}
      @keyframes orin-pulse{50%{transform:scale(1.15);opacity:.9}}
      .orin-cw,.orin-ccw{transform-origin:160px 160px;animation:orin-spin 22s linear infinite}
      .orin-ccw{animation-duration:32s;animation-direction:reverse}
      .orin-nucleus{animation:orin-pulse 2.4s ease-in-out infinite}
      @media(prefers-reduced-motion:reduce){.orin-cw,.orin-ccw,.orin-nucleus{animation:none}}
    `}</style>
    {showOrbitalRing && <svg viewBox="26 26 268 268" className="absolute inset-0 w-full h-full" aria-hidden="true">
      <defs><radialGradient id={id}><stop stopColor="var(--orin-ring)" stopOpacity=".28"/><stop offset="1" stopColor="var(--orin-ring)" stopOpacity="0"/></radialGradient></defs>
      <circle cx="160" cy="160" r="90" fill={`url(#${id})`}/>
      <g fill="none" stroke="var(--orin-ring)">
        {[123,118,104,84,65].map((r,i)=><circle key={r} cx="160" cy="160" r={r} opacity={[.15,.25,.12,.18,.5][i]} strokeWidth=".7"/>)}
        {Array.from({length:120},(_,i)=>{const a=i*Math.PI/60,r=i%5===0?112:114;return <line key={i} x1={160+r*Math.cos(a)} y1={160+r*Math.sin(a)} x2={160+116*Math.cos(a)} y2={160+116*Math.sin(a)} strokeWidth={i%5===0?1.2:.5} opacity={i%5===0?.75:.3}/>;})}
        <g className="orin-cw">{[[107,3,'70 22 16 79',.8],[111,.8,'100 29 30 35',.55],[75,2.3,'66 12 17 29',1],[71,.7,'34 7 5 12',.65]].map(([r,w,d,o])=><circle key={r} cx="160" cy="160" r={Number(r)} strokeWidth={Number(w)} strokeDasharray={String(d)} opacity={Number(o)}/>)}</g>
        <g className="orin-ccw">{[[94,4,'42 9 42 69',.65],[89,1,'55 12 10 22',.8],[81,.8,'23 6 9 6',.4]].map(([r,w,d,o])=><circle key={r} cx="160" cy="160" r={Number(r)} strokeWidth={Number(w)} strokeDasharray={String(d)} opacity={Number(o)}/>)}</g>
        <circle cx="160" cy="160" r="54" strokeWidth="1.4"/><circle cx="160" cy="160" r="59" opacity=".6"/><circle cx="160" cy="160" r="63" strokeWidth="2" strokeDasharray="30 16" opacity=".8"/>
      </g>
    </svg>}
    <canvas ref={canvas} width={360} height={360} aria-hidden="true" className="absolute rounded-full" style={{width:showOrbitalRing?'39.23%':'100%',height:showOrbitalRing?'39.23%':'100%',left:showOrbitalRing?'30.385%':0,top:showOrbitalRing?'30.385%':0,boxShadow:'0 0 8px #00d65b38'}}/>
    <span aria-hidden="true" className="orin-nucleus absolute rounded-full bg-white" style={{width:'2.3%',height:'2.3%',left:'48.85%',top:'48.85%',boxShadow:'0 0 3px 1px #fff,0 0 8px 2px #00ff6680'}}/>
  </div>;
};
