(function(){
  'use strict';

  var CFG = {
    typeSpeed: 60,
    typePause: 800,
    petalCount: 3,
    petalInterval: 3500,
    tapSecret: 3,
  };

  var C = {
    pink: '#ff6b9d',
    pinkLight: '#ffa6c9',
    pinkDeep: '#e84393',
    pinkPale: '#ffd1e8',
    rose: '#c0397a',
    roseDark: '#a03060',
    gold: '#ffd700',
    goldSoft: '#ffe066',
    goldPale: '#fff3b0',
    purpleLight: '#c39bd3',
    blush: '#ffe4ec',
  };

  var $ = function(s){return document.querySelector(s)};
  var $$ = function(s){return document.querySelectorAll(s)};

  var openingScene = $('#opening-scene');
  var typeEl = $('#typewriter-text');
  var startHint = $('#start-hint');
  var footerText = $('#footer-text');
  var svg = $('#bouquet-svg');
  var letterOv = $('#letter-overlay');
  var closeBtn = $('#close-letter');
  var secretMsg = $('#secret-message');
  var particles = $('#particles');

  // ==================== TYPEWRITER ====================

  var typeLines = [
    'Hey Beautiful...',
    'I couldn\'t send flowers today.',
    'So I built them.',
    'Just for you.',
  ];

  var typeBusy = false;

  function runTypewriter(){
    if(typeBusy)return;
    typeBusy=true;
    typeEl.textContent='';
    var li=0,ci=0,paused=false;
    function next(){
      if(li>=typeLines.length){
        startHint.classList.remove('hidden');
        typeBusy=false;
        return;
      }
      var line=typeLines[li];
      if(ci<line.length){
        typeEl.textContent=line.substring(0,ci+1);
        typeEl.innerHTML+='<span class="cursor"></span>';
        ci++;
        setTimeout(next,CFG.typeSpeed);
      }else{
        if(paused){paused=false;li++;ci=0;typeEl.textContent='';setTimeout(next,CFG.typeSpeed*2);}
        else{paused=true;setTimeout(next,CFG.typePause);}
      }
    }
    next();
  }

  // ==================== SCENE TRANSITION ====================

  var transitioned=false;

  function startScene(){
    if(transitioned)return;
    transitioned=true;
    startMusic();
    startHint.classList.add('hidden');
    openingScene.classList.add('fade-out');
    setTimeout(function(){
      openingScene.style.display='none';
      footerText.classList.add('visible');
      setTimeout(startSway, 2500);
    },1500);
  }

  // ==================== SWAY ====================

  function startSway(){
    var flowers = svg.querySelectorAll('.flr');
    for(var i=0;i<flowers.length;i++){
      flowers[i].classList.add('sway');
    }
  }

  // ==================== FLOATING HEARTS ====================

  var hrtIdx=0;

  function makeHeart(){
    var el=document.createElement('div');
    el.className='fh';
    var sz=rnd(10,22);
    el.style.setProperty('--hs',sz+'px');
    el.style.left=rnd(5,90)+'%';
    var hc=pick([C.pink,C.pinkLight,C.pinkDeep,C.rose,C.purpleLight]);
    el.style.setProperty('--hc',hc);
    var hp=[[0,1,0,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,1,1,0],[0,0,1,0,0]];
    var ps=Math.max(2,Math.floor(sz/5));
    for(var y=0;y<5;y++){for(var x=0;x<5;x++){if(hp[y][x]){
      var px=document.createElement('div');
      px.className='hp';
      px.style.left=(x*ps)+'px';px.style.top=(y*ps)+'px';
      px.style.width=ps+'px';px.style.height=ps+'px';px.style.background=hc;
      el.appendChild(px);
    }}}
    var dur=rnd(16,26);var dl=rnd(0,8);var dx=rnd(-60,60);
    var nm='hf'+(hrtIdx++);
    var ss=document.createElement('style');
    ss.textContent='@keyframes '+nm+'{0%{transform:translateY(100vh) translateX(0) scale(0.3);opacity:0}10%{opacity:0.45}50%{transform:translateY(38vh) translateX('+dx+'px) scale(1);opacity:0.5}90%{opacity:0.25}100%{transform:translateY(-20vh) translateX('+(dx*0.5).toFixed(0)+'px) scale(0.5);opacity:0}}';
    document.head.appendChild(ss);
    el.style.animation=nm+' '+dur+'s '+dl+'s ease-in-out infinite';
    particles.appendChild(el);
  }

  function initHearts(){
    for(var i=0;i<4;i++)makeHeart();
  }

  // ==================== FALLING PETALS ====================

  var ptInt=null;

  function makePetal(){
    var el=document.createElement('div');
    el.className='ptl';
    var sz=rnd(5,11);
    el.style.width=sz+'px';el.style.height=sz+'px';
    el.style.left=rnd(0,95)+'%';
    el.style.background=pick([C.pink,C.pinkLight,C.pinkPale,C.pinkDeep,C.rose,C.blush]);
    var dur=rnd(6,12);var dl=rnd(0,4);var dr=rnd(-60,60);
    el.style.animation='petalfall '+dur+'s linear infinite';
    el.style.animationDelay=dl+'s';
    el.style.setProperty('--dr',dr+'px');
    particles.appendChild(el);
    setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},(dur+dl)*1000+500);
  }

  function startPetals(){
    for(var i=0;i<CFG.petalCount;i++)setTimeout(makePetal,i*1200);
    ptInt=setInterval(makePetal,CFG.petalInterval);
  }

  // ==================== SPARKLES ====================

  var spkIdx=0;

  function burstSparkles(cx,cy){
    var n=rnd(5,10);
    cx=cx||window.innerWidth*0.5;cy=cy||window.innerHeight*0.35;
    for(var i=0;i<n;i++){
      (function(i){
        setTimeout(function(){
          var el=document.createElement('div');
          el.className='spk';
          var sz=rnd(3,9);var ang=rnd(0,Math.PI*2);var dist=rnd(25,80);var dur=rnd(0.35,0.95);
          el.style.left=cx+'px';el.style.top=cy+'px';
          el.style.setProperty('--ssz',sz+'px');
          el.style.background=pick([C.gold,C.goldSoft,C.pinkLight,C.goldPale,'#fff']);
          var tx=Math.cos(ang)*dist;var ty=Math.sin(ang)*dist;
          var nm='sk'+(spkIdx++);
          var ss=document.createElement('style');
          ss.textContent='@keyframes '+nm+'{0%{transform:translate(0,0) scale(1) rotate(0deg);opacity:1}100%{transform:translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale(0) rotate(360deg);opacity:0}}';
          document.head.appendChild(ss);
          el.style.animation=nm+' '+dur+'s ease-out forwards';
          particles.appendChild(el);
          setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},dur*1000+100);
        },i*60);
      })(i);
    }
  }

  // ==================== HEART BURST ====================

  var bstIdx=0;

  function burstHearts(cx,cy){
    cx=cx||window.innerWidth*0.5;cy=cy||window.innerHeight*0.35;
    for(var hi=0;hi<18;hi++){
      (function(hi){
        setTimeout(function(){
          var el=document.createElement('div');
          el.className='bh';
          var sz=rnd(14,28);
          el.style.setProperty('--bhs',sz+'px');
          var bc=pick([C.pink,C.pinkDeep,C.rose,C.pinkLight,C.blush,'#ff2d55']);
          el.style.setProperty('--bc',bc);
          var hp=[[0,1,0,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,1,1,0],[0,0,1,0,0]];
          var ps=Math.max(2,Math.floor(sz/5));
          for(var py=0;py<5;py++){for(var px=0;px<5;px++){if(hp[py][px]){
            var p=document.createElement('div');
            p.className='hp';
            p.style.left=(px*ps)+'px';p.style.top=(py*ps)+'px';
            p.style.width=ps+'px';p.style.height=ps+'px';p.style.background=bc;
            el.appendChild(p);
          }}}
          var ang=rnd(0,Math.PI*2);var vel=rnd(60,150);var dur=rnd(0.7,1.8);var g=60;
          el.style.left=cx+'px';el.style.top=cy+'px';
          var vx=Math.cos(ang)*vel;var vy=Math.sin(ang)*vel;
          var nm='bs'+(bstIdx++);
          var kf='@keyframes '+nm+'{';
          for(var s=0;s<=20;s++){
            var t=s/20;var t2=t*dur;
            var pxx=vx*t2;var pyy=vy*t2+0.5*g*t2*t2;
            var sc=1-t*0.5;var rt=t*360;var op=1-t*0.85;
            kf+=(t*100).toFixed(0)+'%{transform:translate('+pxx.toFixed(1)+'px,'+pyy.toFixed(1)+'px) scale('+sc.toFixed(2)+') rotate('+rt.toFixed(0)+'deg);opacity:'+op.toFixed(2)+'}';
          }
          kf+='}';
          var ss=document.createElement('style');
          ss.textContent=kf;document.head.appendChild(ss);
          el.style.animation=nm+' '+dur+'s linear forwards';
          particles.appendChild(el);
          setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},dur*1000+200);
        },hi*40);
      })(hi);
    }
  }

  // ==================== LOVE LETTER ====================

  function showLetter(){
    letterOv.classList.remove('hidden');
    void letterOv.offsetWidth;
    letterOv.classList.add('visible');
  }

  function hideLetter(){
    letterOv.classList.remove('visible');
    setTimeout(function(){letterOv.classList.add('hidden')},400);
  }

  // ==================== SECRET MESSAGE ====================

  function showSecret(){
    secretMsg.classList.remove('hidden');
    void secretMsg.offsetWidth;
    secretMsg.classList.add('visible');
    setTimeout(function(){
      secretMsg.classList.remove('visible');
      setTimeout(function(){secretMsg.classList.add('hidden')},800);
    },5000);
    burstSparkles();
    setTimeout(function(){burstHearts()},300);
  }

  // ==================== TAP HANDLER ====================

  var tapCount=0;

  function onTap(){
    tapCount++;
    if(tapCount===CFG.tapSecret){
      showSecret();
      tapCount=0;
      return;
    }
    burstHearts();
    burstSparkles();
    if(!letterOv.classList.contains('visible')){
      setTimeout(showLetter,800);
    }
  }

  // ==================== PARALLAX ====================

  function onPointerMove(e){
    if(!footerText.classList.contains('visible'))return;
    var cx=window.innerWidth/2;
    var cy=window.innerHeight/2;
    var x,y;
    if(e.touches){x=e.touches[0].clientX;y=e.touches[0].clientY;}
    else{x=e.clientX;y=e.clientY;}
    var px=((x-cx)/cx)*6;
    var py=((y-cy)/cy)*6;
    px=Math.max(-6,Math.min(6,px));
    py=Math.max(-6,Math.min(6,py));
    svg.style.transform='translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px)';
  }

  // ==================== AUDIO ====================

  var musicStarted = false;

  function startMusic(){
    if(musicStarted) return;
    musicStarted = true;
    var audio = document.getElementById('bgMusic');
    if(!audio) return;
    audio.volume = 0;
    audio.currentTime = 12 ;
    var p = audio.play();
    if(p !== undefined){
      p.then(function(){
        var t0 = Date.now();
        (function fade(){
          var elapsed = Date.now() - t0;
          var progress = Math.min(elapsed / 3000, 1);
          audio.volume = progress * 0.10;
          if(progress < 1) requestAnimationFrame(fade);
        })();
      }).catch(function(){});
    }
  }

  // ==================== UTILS ====================

  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  function rnd(a,b){return Math.random()*(b-a)+a}

  // ==================== EVENTS ====================

  startHint.addEventListener('click',startScene);
  startHint.addEventListener('touchend',function(e){e.preventDefault();startScene()});

  closeBtn.addEventListener('click',hideLetter);
  closeBtn.addEventListener('touchend',function(e){e.preventDefault();hideLetter()});

  letterOv.addEventListener('click',function(e){if(e.target===letterOv)hideLetter()});

  var tapArea = $('#tap-area');
  tapArea.addEventListener('click',onTap);
  tapArea.addEventListener('touchend',function(e){e.preventDefault();onTap()});

  document.addEventListener('mousemove',onPointerMove);
  document.addEventListener('touchmove',function(e){onPointerMove(e)},{passive:true});

  // ==================== INIT ====================

  function init(){
    runTypewriter();
    initHearts();
    setTimeout(startPetals,3500);
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',init);
  }else{
    init();
  }
})();
