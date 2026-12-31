// The optional private fragment is read in the browser only. Never log or send it.
(() => {
  const match=location.hash.match(/^#wrapped=([a-zA-Z]{1,14})-(\d{1,4})-(\d{1,4})-(\d{1,3})-(\d{1,4})-(\d{1,2})$/);
  if(!match) return;
  const [,who,titles,takes,desks,ads,lots]=match;
  const dialog=document.createElement('dialog');
  dialog.setAttribute('aria-label','Wrapped 2026');
  dialog.style.cssText='max-width:100%;max-height:100%;width:100%;height:100%;padding:0;border:0;margin:auto;background:#0b0c1a;color:white;overflow:auto';
  const root=document.createElement('div');
  dialog.append(root);
  root.innerHTML=`<style>
  .dp-film{min-height:100dvh;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:12px;padding:8px;box-sizing:border-box;font-family:system-ui,sans-serif}
  .dp-film canvas{width:min(96vw,calc((100dvh - 116px)*.5625));max-width:560px;height:auto;display:block;cursor:pointer;border-radius:12px}
  .dp-film div{display:flex;gap:7px;flex-wrap:wrap;justify-content:center}
  .dp-film button,.dp-film a{font:600 14px/1.35 system-ui;color:#11152b;background:#ffedab;border:0;border-radius:25px;padding:12px 15px;cursor:pointer;text-decoration:none}
  .dp-film button+button{background:#363751;color:white}.dp-film [hidden]{display:none}
  .dp-film small{font-size:13px;color:#e4e6f4;text-align:center;max-width:96vw}
  </style><section class="dp-film"><canvas width="810" height="1440" role="img" aria-label="Muzikale terugblik op 2026"></canvas><div><button type="button">▶ Start filmpje</button><button type="button" hidden>Video maken</button><button type="button">Alle 40 nummers →</button><a hidden>Video opslaan</a></div><small role="status">Met geluid · 34 seconden</small></section>`;
  document.body.append(dialog);
  const c=root.querySelector('canvas'),q=c.getContext('2d'),[start,record,back]=root.querySelectorAll('button'),save=root.querySelector('a'),msg=root.querySelector('small');
  const covers=[...document.querySelectorAll('.nye-volume img')];
  const W=810,H=1440,pi=Math.PI,ta=pi*2,ink='#12102a',pap='#fff6e2',lime='#deff49',red='#ff5343',blue='#4938ed',pink='#ffacd9',sky='#a2e8ff',pal=[lime,red,sky,pink,pap],{sin,cos}=Math;
  const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>1-Math.pow(1-clamp(x),4),rnd=i=>Math.abs(sin(i*234.71)*987.47)%1;
  function at(x,y,r,z,fn){q.save();q.translate(x,y);q.rotate(r);q.scale(z,z);fn();q.restore()}
  function box(x,y,w,h,col){q.fillStyle=col;q.fillRect(x,y,w,h)}
  function dot(x,y,r,col){q.fillStyle=col;q.beginPath();q.arc(x,y,r,0,ta);q.fill()}
  function poly(pts,col){q.fillStyle=col;q.beginPath();pts.forEach(([x,y])=>q.lineTo(x,y));q.closePath();q.fill()}
  function txt(s,y,sz,col=pap,font='Impact, Arial Black, sans-serif',mw=720,x=405){
    q.fillStyle=col;q.textAlign='center';q.textBaseline='alphabetic';q.font='900 '+sz+'px '+font;
    const m=q.measureText(s);q.fillText(s,x,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,mw)
  }
  function tag(s,x,y,ang,bg,fg,sz=39){at(x,y,ang,1,()=>{q.font='900 '+sz+'px sans-serif';let w=Math.min(715,q.measureText(s).width+60);box(-w/2+6,-sz*.89+7,w,sz*1.78,ink);box(-w/2,-sz*.89,w,sz*1.78,bg);txt(s,0,sz,fg,'sans-serif',w-38,0)})}
  function burst(x,y,r,a,n,color,d=.77){poly(Array.from({length:2*n},(_,j)=>[x+cos(j*pi/n+a)*r*(j%2?d:1),y+sin(j*pi/n+a)*r*(j%2?d:1)]),color)}
  function vinyl(x,y,r,t,label){at(x,y,t,1,()=>{dot(0,0,r,ink);for(let j=0;j<20;j++){q.beginPath();q.arc(0,0,r*(.44+j*.027),0,ta);q.strokeStyle='#373250';q.lineWidth=1.6;q.stroke()}for(let j of [0,pi]){q.beginPath();q.moveTo(0,0);q.arc(0,0,r*.98,j,j+.5);q.fillStyle='#fffcff20';q.fill()}dot(0,0,r*.397,label);txt('DORADO',-r*.19,r*.098,ink,'sans-serif',r*.6,0);txt('PROJECT',r*.18,r*.091,ink,'sans-serif',r*.55,0);dot(0,0,r*.047,ink);dot(0,0,r*.021,pap)})}
  function desk(x,y,s,r){at(x,y,r,s,()=>{for(const u of [-128,100]){box(u,-6,26,112,ink);box(u-15,100,65,16,ink);box(u+5,3,7,78,pap)}poly([[-190,-32],[-119,-94],[195,-94],[148,-32]],ink);poly([[-174,-38],[-116,-88],[181,-88],[145,-38]],pap);box(-190,-34,338,25,ink);box(-185,-29,328,13,lime);box(48,-10,64,16,ink);dot(60,-3,3,red);dot(75,-3,3,pap)})}
  function cover(i,x,y,r,w){at(x,y,r,1,()=>{box(-w/2+9,-w/2+12,w,w,ink);box(-w/2-5,-w/2-5,w+10,w+10,pap);if(covers[i]?.naturalWidth)q.drawImage(covers[i],-w/2,-w/2,w,w);else vinyl(0,0,w/2,0,pink)})}
  function frame(T){
    let k=Math.min(9,Math.floor(T/3.2)),u=T-k*3.2,b=Math.exp(-9*(T%.4)),p=ease(u/.39),bg=[blue,lime,pink,red,sky,pap,blue,lime,ink,blue][k],fg=[0,6,8,9].includes(k)?pap:ink,ac=[lime,blue,blue,ink,red,red,lime,blue,lime,lime][k];box(0,0,W,H,bg);
    for(let i=0;i<5;i++){q.beginPath();q.arc(40+730*(k%2),840,290+70*i+23*sin(T*2),0,ta);q.strokeStyle=fg+'19';q.lineWidth=3;q.stroke()}
    const line=(s,y,sz,color=fg,d=.06)=>{let v=ease((u-d)/.32);at(405,y+55*(1-v),0,.87+.13*v,()=>{q.globalAlpha=v;txt(s,0,sz,color,undefined,714,0)})};
    let num=(n,y,sz,suf='')=>line(Math.round(n*ease(u/.68))+suf,y,sz*(1+.024*b),fg,0);
    if(k===0){vinyl(410,847,357+10*b,T*1.8,pink);burst(655,690,117,-.2+T*.1,14,lime);at(655,689,-.17,1,()=>txt('PLAY',0,59,ink,'sans-serif',136,0));line(who.toUpperCase(),268,183,pap,0);line('WRAPPED',443,170,lime,.11);tag('2026',405,1065,-.115,pap,ink,94);line('Even rustig aan dit jaar.',1250,45,pap,.42)}
    if(k===1){for(let j=0;j<3;j++)vinyl(405+(j-1)*188*p,363+18*cos(j*3),149+6*b,T*2+j,[pink,red,sky][j]);num(titles,749,402);line('VERSCHILLENDE TITELS',976,98);tag(takes+' opnamen in Songer',405,1118,-.045,blue,pap,44);line('En ik maar denken dat ik één hit had.',1253,35,ink,.5)}
    if(k===2){for(let i=0;i<6;i++)desk(206+(i%2)*397+(i%2?1:-1)*470*(1-ease((u-i*.06)/.5)),285+156*Math.floor(i/2)+10*sin(T*5+i),.81,.06*sin(T*3+i));num(desks,839,341);line('BUREAUS GEKOCHT',1036,101);tag('In één keer. In Assen.',405,1164,-.052,lime,ink);line('Voor die ene thuiswerkdag.',1261,36,ink,.5)}
    if(k===3){line('MARKTPLAATS',250,126);num(ads,506,345,'+');line('ADVERTENTIES',728,120);for(let i=0;i<3;i++){let x=[319,512,337][i]+(1-ease((u-.35-i*.33)/.36))*(i%2?-870:870);tag(['Is dit nog beschikbaar?','Wat is je laagste prijs?','Kan het in een envelop?'][i],x,901+i*132,[.055,-.05,.023][i],i==1?lime:pap,ink,39)}}
    if(k===4){line('GRATIS OPHALEN',230,116);num(lots,456,362);line('PARTIJEN TROEP',683,120);['Roldeurkast','Paskamer + kast','Pallets en hout','3 lockerkasten'].forEach((a,i)=>tag(a,405+(i%2?-1:1)*(86+750*(1-ease((u-.18-i*.12)/.35))),841+i*109,(i%2?-.048:.05),i%2?ink:blue,pap,40));line('Eén voorwaarde. Álles meenemen.',1280,38,ink,.55)}
    if(k===5){line('EN TOEN…',244,116);vinyl(405,602,275,T*1.2,red);at(405,612,-.245,1+.6*(1-ease((u-.55)/.2)),()=>{q.globalAlpha=ease((u-.52)/.13);box(-341,-93,682,186,red);box(-333,-85,666,170,pap);box(-323,-75,646,150,red);txt('EXIT '+who.toUpperCase(),0,118,pap,undefined,602,0)});line('MIJN PLATENLABEL',1000,109);line('HEEFT ME ERUIT GEGOOID.',1124,100);line('De reden?',1260,47,red,1.4)}
    if(k===6){burst(395,696,540+23*b,T*.21,24,ink,.83);line('IK MAAK',405,151);line('TE GOEIE',620,202,lime,.17);line('MUZIEK.',853,211);if(u>.65)tag('Bron?',405,1108,-.09,pink,ink,43);line('Ikzelf.',1232,49,pap,1.25)}
    if(k===7){line('DUS DAN MAAR',220,111);line('IN EIGEN BEHEER.',348,110);for(let i=0;i<4;i++){let v=ease((u-i*.11)/.5);cover(i,405+(i-1.5)*150*v,753+Math.abs(i-1.5)*57+(1-v)*930,(i-1.5)*.24+.03*sin(T*4+i),337)}line('4 ALBUMS',1115,145);line('Voor oud en nieuw.',1240,56,ink,.45)}
    if(k===8){for(let i=0;i<4;i++)cover(i,249+312*(i%2),336+303*Math.floor(i/2),.045*sin(T*3+i),283);num(40,952,309);line('NIEUWJAARSTRACKS',1133,100,lime,.24);tag('The Last Night on Earth',405,1263,-.034,pap,ink,42)}
    if(k===9){for(let j=0;j<11;j++){let v=(u+.7+j*.39)%2.45/2.45;for(let i=0;i<28;i++){let ang=i/28*ta,r=230*Math.pow(v,.65)*(.6+rnd(j*43+i)*.65);q.globalAlpha=.6*(1-v);at(rnd(j*99+2)*810+cos(ang)*r,138+rnd(j*73+1)*1090+sin(ang)*r+140*v*v,ang,.9,()=>box(-12,-3,24,6,pal[j%5]));q.globalAlpha=1}}line('IEDEREEN EEN',289,107);line('FANTASTISCH',427,138);line('2027',690,400,lime,.15);line('GEWENST!',941,150);tag('doradoproject.com',405,1130,-.045,pap,ink,54);line('Groet van '+who,1266,45,pap,.62)}
    for(let j=0;j<14;j++){let x=(j%2?790:20)+6*cos(T*3+j),y=153+(rnd(j*44+4)*1140+T*44)%1150;if(j%3==0)burst(x,y,14+4*b,T+j,4,ac,.25);else at(x,y,T+j,1,()=>box(-4,-10,8,20,ac))}
    box(43,58,724,4,fg+'4d');box(43,58,724*clamp(T/33.6),4,fg);
    txt('DORADO PROJECT',109,28,fg,'sans-serif',295,193);txt(String(k+1).padStart(2,'0')+' / 10',109,27,fg,'sans-serif',150,693);
    for(let j=0;j<17;j++){let h=7+(10+31*b)*(.5+.5*cos(j*1.72+T*12));box(48+9*j,1357-h/2,5,h,fg)}
    txt('NIKS MEER OP DE BANK    /    VOL. 3',1357,24,fg,'sans-serif',500,515);
    if(k<9&&u>3.0){let a=(u-3)/.2;poly([[-100,1510-a*1820],[910,1710-a*1820],[910,2000],[-100,2000]],ac)}
  }

  const audio=new Audio();
  audio.preload='metadata';
  const from=152.56, length=33.6;
  let timer=0, recorder, context, capture, url, active=false, ready=false;
  const format=window.MediaRecorder && c.captureStream && window.AudioContext &&
    ['video/mp4;codecs=avc1.42E032,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  function finish(ok){
    cancelAnimationFrame(timer);active=false;audio.pause();audio.volume=1;
    if(recorder && recorder.state!=='inactive'){
      if(!ok)recorder.onstop=null;
      recorder.stop();
    }
    start.textContent=ok?'↻ Nog eens':'▶ Start filmpje';
    record.disabled=false;
    msg.textContent=ok?'Gelukkig nieuwjaar!':'Met geluid · 34 seconden';
  }
  function draw(){
    const t=Math.max(0,audio.currentTime-from);
    frame(Math.min(t,length));
    if(t>=length || audio.ended){finish(true);return}
    if(t>32.4)audio.volume=clamp((length-t)/1.2);
    timer=requestAnimationFrame(draw);
  }
  function begin(exporting){
    if(active){finish(false);return}
    if(!ready){msg.textContent='Even geduld, de muziek wordt geladen…';audio.load();return}
    document.querySelector('#deck audio')?.pause();
    active=true;start.textContent='■ Stop';record.disabled=true;
    msg.textContent=exporting?'Video wordt gemaakt. Houd dit scherm open.':'Niks Meer Op De Bank · Dorado Project';
    audio.currentTime=from;
    try{
      if(exporting && !context){
        context=new AudioContext();
        const node=context.createMediaElementSource(audio);
        capture=context.createMediaStreamDestination();
        node.connect(capture);node.connect(context.destination);
      }
      context?.resume();
      if(exporting){
        const stream=c.captureStream(30);
        stream.addTrack(capture.stream.getAudioTracks()[0]);
        recorder=new MediaRecorder(stream,{mimeType:format,videoBitsPerSecond:4400000,audioBitsPerSecond:160000});
        const data=[];
        recorder.ondataavailable=e=>{if(e.data.size)data.push(e.data)};
        recorder.onstop=()=>{
          stream.getVideoTracks().forEach(x=>x.stop());
          if(!data.length)return;
          if(url)URL.revokeObjectURL(url);
          const ext=format.includes('mp4')?'mp4':'webm';
          url=URL.createObjectURL(new Blob(data,{type:'video/'+ext}));
          save.href=url;save.download=who+'-Wrapped-2026.'+ext;save.hidden=false;
          save.textContent=ext.toUpperCase()+' opslaan';
          msg.textContent='Je video is klaar.';
        };
        recorder.onerror=()=>{finish(false);msg.textContent='Video opslaan lukt in deze browser niet.'};
      }
      audio.play().then(()=>{
        if(!active)return;
        if(exporting)recorder.start();
        draw();
      }).catch(()=>{finish(false);msg.textContent='Tik nog eens op Start filmpje.'});
    }catch{finish(false);msg.textContent='Video opslaan lukt in deze browser niet.'}
  }
  function leave(){
    finish(false);dialog.close();history.replaceState(null,'',location.pathname+location.search);
    if(url)URL.revokeObjectURL(url);
    context?.close();
    dialog.remove();
    document.querySelector('#deck')?.scrollIntoView({block:'center'});
  }
  start.onclick=c.onclick=()=>begin(false);record.onclick=()=>begin(true);back.onclick=leave;
  dialog.oncancel=e=>{e.preventDefault();leave()};
  dialog.showModal();
  covers.forEach(image=>image.loading='eager');
  frame(1.7);
  audio.onloadedmetadata=()=>{
    if(audio.duration<from+length-.5){msg.textContent='De track is te kort voor deze montage.';return}
    ready=true;audio.currentTime=from;
    if(format){record.hidden=false;record.textContent=format.includes('mp4')?'MP4 maken':'Video maken'}
    msg.textContent='Met geluid · 34 seconden';
  };
  audio.onerror=()=>{finish(false);ready=false;msg.textContent='Muziek laden mislukt. Tik om opnieuw te proberen.'};
  audio.onended=()=>{if(active)finish(true)};
  audio.src='/audio/nye/25.m4a';
})();