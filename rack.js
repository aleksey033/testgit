/* One drawing for the technician's sheet and the live cabinet. */
(() => {
  'use strict';
  const ports = [
    {x: 300, y: 121, name: '1'}, {x: 420, y: 121, name: '2'}, {x: 540, y: 121, name: '3'},
    {x: 226, y: 281, name: 'А'}, {x: 342, y: 281, name: 'Б'},
    {x: 498, y: 281, name: 'В'}, {x: 614, y: 281, name: 'Г'}
  ];
  let plan;
  const colors = [
    ['#8c340a', '#f7981b', '#ffdb69'],
    ['#116482', '#33cad4', '#baffec'],
    ['#95204f', '#f56382', '#ffb9b6']
  ];
  const letters = ['А', 'Б', 'В', 'Г'];
  const has = (pair, i) => pair.includes(i);
  const rect = (x,y,w,h,fill) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
  const group = (x,y,inside) => '<g transform="translate('+x+' '+y+')">'+inside+'</g>';
  const repeat = (n,f) => Array.from({length:n}, (_,i)=>f(i)).join('');
  const text = (x,y,str,size,fill='#becad1') => '<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" text-anchor="middle">'+str+'</text>';
  const grad = (name, stops, horizontal=false) =>
    '<linearGradient id="vr-'+name+'" '+(horizontal?'':'x2="0" y2="1"')+'>'+
    stops.map(([offset,color])=>'<stop offset="'+offset+'" stop-color="'+color+'"/>').join('')+'</linearGradient>';
  const defs = '<defs>'+
    grad('rail',[[0,'#1f2936'],[.12,'#516579'],[.17,'#acbbc4'],[.25,'#788794'],[.82,'#425664'],[.88,'#273540'],[1,'#0c1820']],true)+
    grad('steel',[[0,'#a8b7c0'],[.09,'#657584'],[.12,'#415060'],[.8,'#273849'],[.9,'#162431'],[1,'#526273']])+
    grad('blue',[[0,'#65919c'],[.06,'#29546a'],[.45,'#163850'],[1,'#102632']])+
    grad('modem',[[0,'#d7e1d8'],[.05,'#b3bfb9'],[.12,'#899fa2'],[.88,'#5e747d'],[1,'#243b46']])+
    grad('plug',[[0,'#384a58'],[.15,'#afbec1'],[.28,'#71838e'],[.77,'#445765'],[.86,'#819196'],[1,'#253744']],true)+
    '<pattern id="vr-weave" width="12" height="8" patternUnits="userSpaceOnUse">'+rect(0,0,12,8,'#1b2430')+rect(1,1,7,3,'#060c14')+rect(6,5,6,3,'#060c14')+'</pattern>'+
    '<pattern id="vr-grain" width="8" height="4" patternUnits="userSpaceOnUse">'+rect(0,0,8,1,'#03091412')+'</pattern>'+
    '</defs>';
  function screw(x,y) {
    return group(x,y,rect(-8,-5,16,12,'#0c1721')+rect(-5,-8,10,16,'#101d27')+
      rect(-6,-4,12,8,'#7a8a96')+rect(-4,-6,8,12,'#7a8a96')+
      rect(-4,-6,8,2,'#d6e0e0')+rect(-4,4,8,2,'#495765')+
      rect(-4,-1,8,2,'#202e39')+rect(-1,-4,2,8,'#202e39'));
  }
  function socket({x,y,name}, i) {
    const top = i<3;
    return group(x,y,
      rect(-46,-36,92,76,'#071522')+rect(-44,-34,88,68,'#dee6dc')+
      rect(-42,-31,84,66,'#788995')+rect(-39,-28,78,59,'#384959')+
      rect(-35,-24,70,48,'#020a11')+rect(-20,22,40,6,'#020a11')+
      rect(-35,17,70,4,'#121f2c')+
      repeat(8,n=>rect(-29+n*8,-23,4,11,'#aa8046')+rect(-29+n*8,-18,4,5,'#ffc877'))+
      rect(-44,28,8,5,'#233c3f')+rect(36,28,8,5,'#233c3f')+
      rect(-24,top?-73:39,48,31,'#132431')+
      rect(-24,top?-73:39,48,3,top?colors[i][1]:'#9ba7ae')+
      text(0,top?-47:65,name,33,top?colors[i][2]:'#fff9de')
    );
  }
  function modem(x, n) {
    const side = n===1?62:286;
    return group(x,226,
      rect(-3,-3,354,143,'#09111d')+rect(0,0,348,133,'url(#vr-modem)')+
      rect(0,4,3,122,'#d3d9d3')+rect(343,4,5,122,'#314450')+
      rect(0,0,348,130,'url(#vr-grain)')+
      rect(side-49,19,98,28,'#1b3240')+text(side,40,'МОДЕМ '+n,19,'#ecede2')+
      repeat(3,i=>rect(side-39+i*33,61,12,9,'#30434c')+rect(side-37+i*33,63,8,5,'#193536'))+
      repeat(11,i=>rect(side-42+i*8,88,4,23,'#32454f')+rect(side-42+i*8,111,4,2,'#a6b0ae'))+
      screw(11,12)+screw(11,119)+screw(336,12)+screw(336,119));
  }
  function cabinet() {
    return defs+
      rect(0,0,840,404,'#030911')+rect(6,6,828,392,'#172334')+
      rect(44,8,752,389,'url(#vr-weave)')+
      [12,780].map(x=>group(x,0,rect(0,8,48,387,'url(#vr-rail)')+
        repeat(13,n=>rect(17,17+n*30,14,12,'#11212b')+rect(17,29+n*30,14,2,'#9aa7ad'))+
        [51,151,248,347].map(y=>screw(24,y)).join(''))).join('')+
      [8,371].map(y=>group(62,y,rect(0,0,716,25,'url(#vr-steel)')+screw(14,12)+screw(702,12)+
        repeat(53,i=>rect(43+i*12,6,7,12,'#091722')))).join('')+
      rect(65,36,710,135,'#05141e')+rect(68,39,704,127,'url(#vr-blue)')+
      rect(68,39,704,127,'url(#vr-grain)')+
      rect(72,40,3,122,'#3d7086')+rect(764,40,5,122,'#0a1f2b')+
      screw(85,55)+screw(85,151)+screw(755,55)+screw(755,151)+
      [12,18,31,18,12,18,31,18,12].map((h,i)=>rect(124+i*10,81-h,5,h,'#81d7e4')).join('')+
      text(166,109,'CISCO',27,'#abdee3')+
      repeat(16,i=>rect(112+i*7,126,4,23,'#041928')+rect(112+i*7,148,4,2,'#3c5a69'))+
      repeat(14,i=>rect(613+i*9,61,5,35,'#081d2c')+rect(613+i*9,96,5,2,'#3f6474'))+
      ['PWR','SYS','ACT'].map((s,i)=>rect(622+i*44,112,14,10,'#0b1c21')+rect(624+i*44,114,10,6,'#214343')+text(629+i*44,145,s,15)).join('')+
      rect(66,178,708,36,'url(#vr-steel)')+rect(67,183,706,25,'#0c1822')+
      repeat(18,i=>rect(74+i*39,185,18,19,'#25323e')+rect(74+i*39,185,18,3,'#3a4957'))+
      modem(68,1)+modem(424,2)+ports.map(socket).join('');
  }
  function plug(i,c) {
    const {x,y}=ports[i];
    return '<g transform="translate('+x+' '+y+') scale(1 '+(i<3?1:-1)+')">'+
      rect(-32,-22,64,46,'#0b131e')+rect(-28,-20,56,39,'url(#vr-plug)')+
      repeat(8,n=>rect(-23+n*6,-17,3,11,'#d4c393'))+
      rect(-25,-3,50,24,c[0])+rect(-23,-2,44,19,c[1])+rect(-21,-2,5,19,c[2])+
      repeat(3,n=>rect(-19+2*n,21+n*6,38-4*n,7,c[0])+rect(-17+2*n,21+n*6,31-4*n,4,c[1])+rect(-15+2*n,21+n*6,6,4,c[2]))+
      '</g>';
  }
  function cable([a,b]) {
    const u=ports[a], v=ports[b], c=colors[a];
    const d='M'+u.x+' '+(u.y+22)+' C'+u.x+' '+(224+a*4)+' '+v.x+' '+(173+a*5)+' '+v.x+' '+(v.y-22);
    const line=(w,color,x=0,y=0)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" transform="translate('+x+' '+y+')"/>';
    return line(25,'#02060da0',5,9)+line(22,'#06101a')+line(18,c[0])+line(13,c[1],-1,-1)+line(4,c[2],-3,-4)+plug(a,c)+plug(b,c);
  }

  const styles=`
    #vr-dialog { --ink:#f4f3e5; --gold:#ffcc6a; --steel:#9babb7; --dark:#0b1521;
      --gap:clamp(10px,2.1vmin,22px); --fs:clamp(21px,3.55vmin,34px);
      width:100%;height:100%;max-width:none;max-height:none;inset:0;box-sizing:border-box;
      margin:0;padding:0;border:0;background:transparent;color:var(--ink);touch-action:manipulation;
      font-family:Pixel,monospace;font-size:var(--fs);line-height:1.15;user-select:none; }
    #vr-dialog::backdrop {background:#040916c7;backdrop-filter:blur(4px)}
    #vr-dialog * {box-sizing:border-box}
    #vr-dialog[open] {display:grid;place-items:center}
    #vr-dialog .vr-wrap {width:min(94vw,130vh,1220px);width:min(94vw,130dvh,1220px);margin:auto}
    #vr-dialog .vr-card {padding:var(--gap);background:#121e2c;
      border:3px solid #72869a;outline:4px solid #060d18;box-shadow:inset 0 0 0 3px #25394b, 0 7px 0 #030913;}
    #vr-dialog .vr-title,#vr-dialog .vr-note,#vr-dialog .vr-controls,#vr-dialog button.vr-command {display:flex;align-items:center;justify-content:space-between;gap:var(--gap)}
    #vr-dialog .vr-title {margin:0 0 var(--gap);padding-bottom:calc(var(--gap)*.65);border-bottom:2px solid #425668}
    #vr-dialog h2 {margin:0;font:inherit;font-size:1.38em;color:var(--gold);line-height:1.1}
    #vr-dialog .vr-count {white-space:nowrap;display:flex;align-items:center;gap:.45em;font-size:1.05em}
    #vr-dialog .vr-count i {width:.59em;height:.59em;background:#263444;border:2px solid #848f95}
    #vr-dialog .vr-count i.vr-done {background:#83db9e;border-color:#bcffd4}
    #vr-dialog .vr-body {position:relative;line-height:0;border:2px solid #030815}
    #vr-dialog .vr-art {width:100%;height:auto;display:block;font:inherit}
    #vr-dialog .vr-note {margin:var(--gap) 0 0;justify-content:center;text-align:center;min-height:1.15em}
    #vr-dialog .vr-note.vr-err {color:#ff9790}
    #vr-dialog .vr-note.vr-ok {color:#93e5ba}
    #vr-dialog .vr-controls {justify-content:center;margin-top:calc(var(--gap)*1.1);gap:calc(var(--gap)*1.3)}
    #vr-dialog button {margin:0;font:inherit;line-height:1.1;cursor:pointer;transform:none;letter-spacing:normal;appearance:none;text-transform:none;border-radius:0}
    #vr-dialog button.vr-command {background:#101d2c;border:2px solid #77889a;box-shadow:0 4px 0 #030914, inset 0 0 0 2px #293e50;
      color:var(--ink);padding:.38em .8em;gap:.65em}
    #vr-dialog .vr-command kbd {display:grid;place-items:center;font:inherit;background:#25394a;
      border:2px solid var(--gold);color:var(--gold);min-width:1.55em;height:1.48em;box-shadow:0 2px 0 #8e7037;}
    #vr-dialog .vr-command:hover,#vr-dialog .vr-command:focus-visible {border-color:var(--gold);outline:0;background:#23384d}
    #vr-dialog .vr-command:active {transform:translateY(2px)}
    #vr-dialog button.vr-hit {position:absolute;background:transparent;padding:0;border:0;outline:0;box-shadow:none;
      width:13.6%;height:37%;transform:translate(-50%,-50%);touch-action:none}
    #vr-dialog button.vr-hit::after {position:absolute;inset:20% 6%;content:'';border:clamp(2px,.4vmin,5px) solid transparent}
    #vr-dialog button.vr-hit:focus-visible::after {border-color:#fff}
    @media (hover:hover) {#vr-dialog button.vr-hit:hover::after {border-color:#fff5cb}}
    #vr-dialog button.vr-hit[aria-pressed=true]::after {border-color:var(--gold);background:#ffcb6925;box-shadow:0 0 .45em #ffbf4088}
    #vr-dialog .vr-paper .vr-card {background-color:#e4d7b6;color:#242b33;border:0;outline:2px solid #978667;
      box-shadow:inset 0 0 0 5px #e4d7b6,inset 0 0 0 7px #534f47,0 6px 0 #9c8d6c,0 9px 0 #2a2420;
      background-image:linear-gradient(90deg,transparent 49%,#98886b22 50%,#fff5ce4d 50.3%,transparent 51%),
      linear-gradient(#48597c13 1px, transparent 1px),linear-gradient(90deg,#48597c13 1px, transparent 1px);
      background-size:100% 100%,17px 17px,17px 17px;padding:calc(var(--gap) * 1.4)}
    #vr-dialog .vr-paper h2 {color:#273341}
    #vr-dialog .vr-paper .vr-title {border-color:#616056}
    #vr-dialog .vr-paper .vr-body {box-shadow:0 0 0 3px #fff3cc}
    #vr-dialog .vr-stamp {border:2px solid currentColor;font-size:.88em;color:#9e4130;padding:.19em .48em;transform:rotate(-3deg);white-space:nowrap}
    #vr-dialog .vr-key {display:flex;align-items:center;gap:.45em;white-space:nowrap}
    #vr-dialog .vr-key i {height:.45em;width:1em;border:1px solid #242b33}
    #vr-dialog .vr-paper .vr-note {gap:8%;font-size:1.1em}
    @media (max-aspect-ratio:3/4) {
      #vr-dialog .vr-wrap {width:96vw}
      #vr-dialog h2 {font-size:1.16em}
      #vr-dialog .vr-stamp {font-size:.77em}
      #vr-dialog button.vr-command {padding:.45em .55em}
      #vr-dialog .vr-paper .vr-note {gap:4%}
      #vr-dialog .vr-key {gap:.22em}
      #vr-dialog .vr-stamp {display:none}
      #vr-dialog .vr-note {min-height:2.4em}
      #vr-dialog .vr-paper .vr-note {min-height:1.35em}
    }
    @media (max-height:618px) {
      #vr-dialog {--gap:7px;--fs:clamp(16px,5.1vh,23px)}
      #vr-dialog .vr-wrap {width:min(94vw,calc((100dvh - 99px - 3em)*2.1))}
      #vr-dialog h2 {font-size:1.12em}
      #vr-dialog button.vr-command {padding:.2em .6em}
      #vr-dialog .vr-stamp {font-size:.78em;padding:.1em .45em}
      #vr-dialog .vr-paper .vr-card {padding:10px 12px}
      #vr-dialog .vr-paper .vr-note {font-size:1em}
    }
  `;
  let dialog, options, mode, showingSheet, selected, solved, timer, drag;
  const $ = sel => dialog.querySelector(sel);
  const hits = () => [...dialog.querySelectorAll('.vr-hit')];
  const sound = name => options?.sfx?.(name);
  function close() {
    clearTimeout(timer);
    options = null;
    drag = null;
    window.removeEventListener('keydown', onKey, true);
    if (dialog?.open) {
      dialog.close();
      dialog.replaceChildren();
    }
  }
  function finish(ok) {
    if (!options) return;
    const callback = ok ? options.onSolve : options.onClose;
    close();
    callback?.();
  }
  function back() {
    if (solved) return finish(true);
    sound('click');
    if (showingSheet && mode==='rack') {
      showingSheet=false;
      build();
    } else finish(false);
  }
  function socketName(i) {
    return (i<3?'Cisco, порт ':'Модем '+(i<5?'1':'2')+', порт ')+ports[i].name;
  }
  function build() {
    const paper = showingSheet;
    const hint = paper ? plan.map(([a,b])=>'<span class="vr-key"><i style="background:'+colors[a][1]+'"></i>'+ports[a].name+' — '+ports[b].name+'</span>').join(''):'';
    const targets = paper?'':ports.map(({x,y},i)=>
      '<button class="vr-hit" data-port="'+i+'" style="left:'+(x/840*100)+'%;top:'+(y/404*100)+'%" aria-label="'+socketName(i)+'"></button>').join('');
    const button = (cmd, key, title) => '<button class="vr-command" data-cmd="'+cmd+'"><kbd>'+key+'</kbd>'+title+'</button>';
    dialog.innerHTML = '<div class="vr-wrap'+(paper?' vr-paper':'')+'">'+
      '<div class="vr-card"><div class="vr-title"><h2 id="vr-label">'+(paper?'Схема подключения':'Шкаф связи')+'</h2>'+
      (paper?'<span class="vr-stamp">ШК-01</span>':'<div class="vr-count"></div>')+'</div>'+
      '<div class="vr-body"><svg class="vr-art" viewBox="0 0 840 404" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true">'+
      cabinet()+'<g class="vr-wires">'+(paper?plan.map(cable).join(''):'')+'</g></svg>'+targets+'</div>'+
      '<div class="vr-note" id="vr-note" role="status">'+hint+'</div></div>'+
      '<div class="vr-controls">'+(!paper?button('sheet','Q','Схема'):'')+
      button('back','E',mode==='paper'?'Положить схему':paper?'К шкафу':'Отойти')+'</div></div>';
    if (!paper) refresh();
  }
  function refresh(msg='', type='') {
    const links=options.links;
    $('.vr-wires').innerHTML=links.map(cable).join('');
    $('.vr-count').innerHTML=repeat(3,i=>'<i class="'+(i<links.length?'vr-done':'')+'"></i>')+links.length+' / 3';
    const note=$('.vr-note');
    note.textContent=msg || (selected<0?'Выберите порт Cisco и порт модема.':selected<3?'Выберите порт модема.':'Выберите порт Cisco.');
    note.className='vr-note '+type;
    hits().forEach((el,i)=>{
      el.setAttribute('aria-pressed',String(i===selected));
      const link=links.find(pair=>has(pair,i));
      el.setAttribute('aria-label',socketName(i)+(link?' — '+socketName(link.find(j=>j!==i)):''));
    });
  }
  function choose(i) {
    if (solved || showingSheet || !ports[i]) return;
    const links = options.links;
    if (links.some(pair=>has(pair,i))) {
      sound('click');
      refresh('Этот кабель уже на месте.', 'vr-ok');
      return;
    }
    if (selected<0 || (selected<3)===(i<3)) {
      selected=selected===i?-1:i;
      sound('click');
      refresh();
      return;
    }
    const a=Math.min(i,selected), b=Math.max(i,selected);
    if (plan[a][1]!==b) {
      sound('bad');
      selected=a;
      refresh('Неверный порт. Сверьтесь со схемой.', 'vr-err');
      return;
    }
    links.push([a,b]);
    selected=-1;
    if (links.length===plan.length) {
      solved=true;
      refresh('Все кабели подключены.', 'vr-ok');
      sound('success');
      timer=setTimeout(()=>finish(true),480);
    } else {
      sound('wire');
      refresh();
    }
  }
  function showPlan() {
    if (mode!=='rack' || solved) return;
    sound('click');
    showingSheet=!showingSheet;
    build();
  }
  function onKey(e) {
    if (!options || e.altKey || e.ctrlKey || e.metaKey) return;
    const {code,key} = e;
    if (code==='Tab') return;
    e.stopImmediatePropagation();
    e.preventDefault();
    if (e.repeat && !code.startsWith('Arrow')) return;
    if (code==='KeyE' || code==='Escape' || /^(e|у)$/i.test(key)) return back();
    if (code==='KeyQ' || /^(q|й)$/i.test(key)) return showPlan();
    if (code==='Enter' || code==='Space') {
      const current=document.activeElement;
      if (current?.matches('#vr-dialog button')) return current.click();
      if (showingSheet) return back();
      const first=hits().find((_, i)=>!options.links.some(p=>has(p,i)) && i<3);
      if (first) first.focus();
      return;
    }
    if (solved || showingSheet) return;
    const buttons=hits();
    let i=buttons.indexOf(document.activeElement);
    const number=Number(key);
    const letter=letters.indexOf(key.toUpperCase());
    const digit=number>0 && number<=3?number-1:-1;
    if (digit>=0 || letter>=0) {
      i=digit>=0?digit:letter+3;
      buttons[i].focus();
      choose(i);
      return;
    }
    if (!code.startsWith('Arrow')) return;
    if (i===-1) i=0;
    else if (code==='ArrowUp') i=i>=3?[0,0,1,2][i-3]:i;
    else if (code==='ArrowDown') i=i<3?[3,4,6][i]:i;
    else {
      const start=i<3?0:3, n=i<3?3:4;
      i=start+(i-start+n+(code==='ArrowLeft'?-1:1))%n;
    }
    buttons[i].focus();
  }
  function init() {
    const style=document.createElement('style');
    style.textContent=styles;
    document.head.append(style);
    dialog=document.createElement('dialog');
    dialog.id='vr-dialog';
    dialog.setAttribute('aria-labelledby','vr-label');
    dialog.setAttribute('aria-describedby','vr-note');
    document.body.append(dialog);
    dialog.addEventListener('cancel',e=>{e.preventDefault();back();});
    dialog.addEventListener('click',e=>{
      const btn=e.target.closest('button');
      if (!btn || !options) return;
      if (btn.dataset.cmd==='back') back();
      else if (btn.dataset.cmd==='sheet') showPlan();
      else choose(Number(btn.dataset.port));
    });
    dialog.addEventListener('pointerdown',e=>{
      const button=e.target.closest('.vr-hit');
      if (!button || !e.isPrimary || e.button!==0) return;
      drag={id:e.pointerId,from:Number(button.dataset.port)};
    });
    dialog.addEventListener('pointercancel',()=>{drag=null;});
    dialog.addEventListener('pointerup',e=>{
      if (!drag || drag.id!==e.pointerId) return;
      const {from}=drag;
      drag=null;
      const to=Number(document.elementFromPoint(e.clientX,e.clientY)?.closest('.vr-hit')?.dataset.port);
      if (!ports[to] || (from<3)===(to<3) || options.links.some(p=>has(p,from))) return;
      selected=from;
      choose(to);
      // A touch pointer can send a synthetic click to its original target.
      const suppress = evt=>{if(evt.detail) evt.stopImmediatePropagation();};
      dialog.addEventListener('click',suppress,true);
      setTimeout(()=>dialog.removeEventListener('click',suppress,true),30);
    });
  }
  function open(nextMode,opts={}) {
    close();
    if (!dialog) init();
    options=opts;plan=opts.plan;
    options.links ??= [];
    mode=nextMode;
    selected=-1;
    solved=false;
    showingSheet=mode==='paper';
    build();
    dialog.showModal();
    window.addEventListener('keydown',onKey,true);
  }
  window.Rack={open,close};
})();
