"use strict";
const ART=[{"src":"assets/artwork/christmas-sparkle-ed4148511edd.jpeg","name":"christmas sparkle"},{"src":"assets/artwork/cupcake-7150a54dfd09.jpeg","name":"cupcake"},{"src":"assets/artwork/feliz-navidad-977880d8730b.jpeg","name":"feliz navidad"},{"src":"assets/artwork/happy-holidays-02cfec029ce1.jpeg","name":"happy holidays"},{"src":"assets/artwork/mailbox-f0b040296b8b.jpeg","name":"mailbox"},{"src":"assets/artwork/north-pole-stamp-f8f672e703b4.jpeg","name":"north pole stamp"},{"src":"assets/artwork/nutcracker-b631a353d1e5.jpeg","name":"nutcracker"},{"src":"assets/artwork/peppermint-7f5debf40de9.jpeg","name":"peppermint"},{"src":"assets/artwork/santa-sleigh-9ab0291b0dd4.jpeg","name":"santa sleigh"},{"src":"assets/artwork/snow-globe-e67e5a9037f0.jpeg","name":"snow globe"},{"src":"assets/artwork/workshop-467500e43bca.jpeg","name":"workshop"},{"src":"749492A0-333F-4083-9034-0CAD7389FAAF.jpeg","name":"Christmas artwork 12"},{"src":"E6D095AA-76A3-4F57-9CFD-10E80396EE12.jpeg","name":"Christmas artwork 13"},{"src":"F7C0A04E-8DEA-44C6-B8C0-D7096913C5EE.jpeg","name":"Christmas artwork 14"}];
const GAMES=[
{id:"express",title:"North Pole Express",desc:"Fly Santa’s sleigh, collect gifts and avoid the icy obstacles.",art:8},
{id:"memory",title:"Christmas Memory Match",desc:"Find pairs of your favorite R46 illustrations.",art:6},
{id:"snow",title:"Snowflakes Are Kisses From Heaven",desc:"Catch snowflakes and hearts as the winter sky speeds up.",art:13},
{id:"puzzle",title:"R46 Christmas Puzzle",desc:"Slide the pieces to put the artwork back together.",art:9},
{id:"advent",title:"R46 Advent Calendar",desc:"Open 24 doors and discover a little Christmas joy.",art:10}];
const $=id=>document.getElementById(id),menu=$("menu"),game=$("game"),play=$("play"),options=$("options"),status=$("status");
let clean=()=>{},sound=false,ctxAudio;
function best(key,value,lower=false){try{let old=Number(localStorage.getItem("r46-"+key));let n=!old?value:lower?Math.min(old,value):Math.max(old,value);localStorage.setItem("r46-"+key,n);return n}catch{return value}}
function chime(good=true){if(!sound)return;try{ctxAudio ||= new (window.AudioContext||window.webkitAudioContext)();ctxAudio.resume();let o=ctxAudio.createOscillator(),g=ctxAudio.createGain(),t=ctxAudio.currentTime;o.type="sine";o.frequency.setValueAtTime(good?660:220,t);g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(ctxAudio.destination);o.start(t);o.stop(t+.2)}catch{}}
$("sound").onclick=()=>{sound=!sound;$("sound").textContent="Sound: "+(sound?"on":"off");$("sound").setAttribute("aria-pressed",sound);chime()};
function button(label,fn,parent=options){let b=document.createElement("button");b.textContent=label;b.onclick=fn;parent.append(b);return b}
function image(a){let i=document.createElement("img");i.src=a.src;i.alt=a.name;return i}
function clear(){clean();clean=()=>{};play.replaceChildren();options.replaceChildren();status.textContent=""}
function home(){clear();game.hidden=true;menu.hidden=false;menu.querySelector("button")?.focus()}
$("home").onclick=home;
function openGame(id){clear();const g=GAMES.find(x=>x.id===id);if(!g)return;menu.hidden=true;game.hidden=false;$("game-title").textContent=g.title;$("instructions").textContent=g.desc;({memory,express:()=>arcade(false),snow:()=>arcade(true),puzzle,advent}[id])();$("game-title").focus()}
for(const g of GAMES){let b=button("",()=>openGame(g.id),menu);b.className="game-card";b.append(image(ART[g.art]));let s=document.createElement("span"),h=document.createElement("strong"),d=document.createElement("small");h.textContent=g.title;d.textContent=g.desc;s.append(h,d);b.append(s)}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function memory(){let timer=0,locked=false,first=null,moves=0,pairs=0,start=Date.now();let size=6;let grid=document.createElement("div");grid.className="memory";play.append(grid);function reset(n){clearTimeout(timer);size=n;first=null;locked=false;moves=pairs=0;start=Date.now();grid.replaceChildren();status.textContent="Find "+n+" pairs!";let deck=shuffle([...Array(n).keys(),...Array(n).keys()]);deck.forEach((a,i)=>{let b=button("♥",()=>flip(b,a),grid);b.className="tile";b.setAttribute("aria-label","Card "+(i+1)+", face down")})}
function hide(b){b.textContent="♥";b.setAttribute("aria-label","Face down card")}
function flip(b,a){if(locked||b.disabled||first?.b===b)return;b.replaceChildren(image(ART[a]));b.setAttribute("aria-label",ART[a].name);if(!first){first={b,a};return}moves++;let p=first;first=null;if(p.a===a){p.b.disabled=b.disabled=true;p.b.classList.add("matched");b.classList.add("matched");pairs++;chime();status.textContent=moves+" moves · "+pairs+"/"+size+" pairs";if(pairs===size){let secs=Math.floor((Date.now()-start)/1000);status.textContent="Merry Christmas! "+moves+" moves · "+secs+"s · best "+best("memory-"+size,moves,true)+" moves"}}else{locked=true;timer=setTimeout(()=>{hide(p.b);hide(b);locked=false;status.textContent=moves+" moves · "+pairs+"/"+size+" pairs"},650)}}
button("Easy",()=>reset(4));button("Classic",()=>reset(6));button("Challenge",()=>reset(8));button("New game",()=>reset(size));reset(6);clean=()=>clearTimeout(timer)}
function arcade(snow){
  const BG_NAME = "christmas-banner-e32be2163181.png";
  const W = 640, H = 440, SY = 350;
  const clamp = v => Math.max(70, Math.min(W - 70, v));
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H; cv.style.touchAction = "none";
  cv.setAttribute("aria-label", snow ? "Snowflake catching game" : "Santa sleigh game");
  play.append(cv);
  const c = cv.getContext("2d");
  let x = W / 2, tx = W / 2, vx = 0, score = 0, lives = 6, level = 1, combo = 0, magnet = 0, shake = 0;
  let objects = [], parts = [], pops = [], last = 0, spawn = 0, frame = 0, active = false, started = 0, speed = 1;
  const keys = new Set();
  const flakes = Array.from({length: 45}, () => ({x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.5, s: 15 + Math.random() * 35, d: Math.random() * 6}));
  const bg = new Image();
  bg.onload = () => { if (!active) draw(); };
  bg.src = new URL(BG_NAME, new URL(ART[0].src, document.baseURI)).href;
  let sprite = null;
  const avatar = new Image();
  avatar.onload = () => { sprite = cutout(avatar); if (!active) draw(); };
  avatar.src = ART[snow ? 11 : 8].src;
  function cutout(img){
    const k = Math.min(1, 320 / img.naturalWidth), w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k);
    const o = document.createElement("canvas"); o.width = w; o.height = h;
    const g = o.getContext("2d"); g.drawImage(img, 0, 0, w, h);
    try {
      const d = g.getImageData(0, 0, w, h), p = d.data, seen = new Uint8Array(w * h), stack = [];
      const light = i => Math.min(p[i*4], p[i*4+1], p[i*4+2]) > 215;
      for (let i = 0; i < w; i++) stack.push(i, (h - 1) * w + i);
      for (let j = 0; j < h; j++) stack.push(j * w, j * w + w - 1);
      while (stack.length){
        const i = stack.pop();
        if (seen[i] || !light(i)) continue;
        seen[i] = 1; p[i*4+3] = 0;
        const px = i % w;
        if (px > 0) stack.push(i - 1);
        if (px < w - 1) stack.push(i + 1);
        if (i >= w) stack.push(i - w);
        if (i < w * (h - 1)) stack.push(i + w);
      }
      g.putImageData(d, 0, 0);
    } catch(e) {}
    return o;
  }
  const aim = e => { const r = cv.getBoundingClientRect(); tx = clamp((e.clientX - r.left) * W / r.width); if (!active){ x = tx; draw(); } };
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); aim(e); });
  cv.addEventListener("pointermove", e => { if (cv.hasPointerCapture(e.pointerId)) aim(e); });
  const down = e => { if (["ArrowLeft","ArrowRight","a","d"].includes(e.key)){ e.preventDefault(); keys.add(e.key); } };
  const up = e => keys.delete(e.key), blur = () => keys.clear();
  window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", blur);
  const pad = document.createElement("div"); pad.className = "pad"; play.append(pad);
  for (const [label, key] of [["◀","ArrowLeft"],["▶","ArrowRight"]]){
    const b = button(label, () => { tx = clamp(tx + (key === "ArrowLeft" ? -85 : 85)); if (!active){ x = tx; draw(); } }, pad);
    b.setAttribute("aria-label", key === "ArrowLeft" ? "Move left" : "Move right");
    b.onpointerdown = e => { b.setPointerCapture(e.pointerId); keys.add(key); };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => keys.delete(key);
  }
  const burst = (bx, by, col, n) => { for (let i = 0; i < n; i++){ const a = Math.random() * 6.28, s = 60 + Math.random() * 160; parts.push({x: bx, y: by, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, life: 1, col, r: 2 + Math.random() * 3}); } };
  const pop = (px, py, text) => pops.push({x: px, y: py, text, life: 1});
  const ICON = {gift: snow ? "❄️" : "🎁", ice: "🧊", heart: "❤️", star: "⭐"};
  function draw(t = performance.now()){
    c.save();
    if (shake > 0) c.translate((Math.random() - .5) * 30 * shake, (Math.random() - .5) * 30 * shake);
    if (bg.complete && bg.naturalWidth){
      const k = Math.max(H / bg.naturalHeight, W / bg.naturalWidth), bw = bg.naturalWidth * k, bh = bg.naturalHeight * k;
      c.drawImage(bg, -Math.max(0, bw - W) * (x - 70) / (W - 140), (H - bh) / 2, bw, bh);
    } else { c.fillStyle = "#8e1b2b"; c.fillRect(0, 0, W, H); }
    const veil = c.createLinearGradient(0, 0, 0, H);
    veil.addColorStop(0, "rgba(25,8,20,.45)"); veil.addColorStop(1, "rgba(25,8,20,.15)");
    c.fillStyle = veil; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.85)";
    for (const f of flakes){ c.beginPath(); c.arc((f.x + Math.sin(t / 1000 + f.d) * 10 + W) % W, (f.y + t / 1000 * f.s) % H, f.r, 0, 6.28); c.fill(); }
    c.fillStyle = "rgba(255,255,255,.92)";
    c.beginPath(); c.moveTo(0, H);
    for (let i = 0; i <= W; i += 20) c.lineTo(i, 412 + Math.sin(i / 55) * 7);
    c.lineTo(W, H); c.fill();
    c.textAlign = "center"; c.textBaseline = "middle"; c.font = "44px system-ui";
    c.shadowColor = "rgba(255,255,255,.9)"; c.shadowBlur = 14;
    for (const o of objects) c.fillText(ICON[o.type], o.x + Math.sin(o.y / 40 + o.ph) * 12, o.y);
    c.shadowBlur = 0;
    for (const p of parts){ c.globalAlpha = Math.max(0, p.life); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.28); c.fill(); }
    c.globalAlpha = 1;
    const bob = Math.sin(t / 280) * 5, tilt = Math.max(-.25, Math.min(.25, vx / 2500));
    c.save(); c.translate(x, SY + bob); c.rotate(tilt);
    if (magnet > 0){ c.fillStyle = "rgba(255,210,90,.35)"; c.beginPath(); c.arc(0, 0, 80 + Math.sin(t / 120) * 6, 0, 6.28); c.fill(); }
    c.shadowColor = "rgba(0,0,0,.4)"; c.shadowBlur = 12; c.shadowOffsetY = 8;
    if (sprite){ const k = Math.min(160 / sprite.width, 115 / sprite.height); c.drawImage(sprite, -sprite.width * k / 2, -sprite.height * k / 2, sprite.width * k, sprite.height * k); }
    else { c.font = "64px system-ui"; c.fillText(snow ? "❤️" : "🛷", 0, 0); }
    c.restore();
    c.font = "bold 26px system-ui"; c.lineWidth = 4; c.strokeStyle = "rgba(60,10,20,.8)"; c.fillStyle = "#fff";
    for (const p of pops){ c.globalAlpha = Math.max(0, p.life); c.strokeText(p.text, p.x, p.y); c.fillText(p.text, p.x, p.y); }
    c.globalAlpha = 1;
    c.font = "22px system-ui"; c.textAlign = "left"; c.fillText("❤️".repeat(Math.max(0, lives)), 14, 26);
    c.textAlign = "right"; c.font = "bold 22px system-ui";
    const mult = 1 + Math.floor(combo / 5);
    if (mult > 1){ c.strokeText("Combo ×" + mult, W - 14, 26); c.fillText("Combo ×" + mult, W - 14, 26); }
    if (magnet > 0){ c.strokeText("⭐ Magnet " + Math.ceil(magnet), W - 14, 56); c.fillText("⭐ Magnet " + Math.ceil(magnet), W - 14, 56); }
    c.restore();
  }
  function tick(t){
    if (!active) return;
    const dt = Math.min((t - last) / 1000 || 0, .05); last = t;
    level = 1 + Math.floor(score / 100);
    if (keys.has("ArrowLeft") || keys.has("a")) tx = clamp(tx - 650 * dt);
    if (keys.has("ArrowRight") || keys.has("d")) tx = clamp(tx + 650 * dt);
    const prev = x; x += (tx - x) * Math.min(1, dt * 10); vx = (x - prev) / (dt || 1);
    magnet = Math.max(0, magnet - dt); shake = Math.max(0, shake - dt);
    if (Math.abs(vx) > 20 || Math.random() < .3) parts.push({x: x - Math.sign(vx || 1) * 55, y: SY + 15 + Math.random() * 10, vx: -vx * .2, vy: 20, life: .8, col: Math.random() < .5 ? "#ffd76a" : "#fff", r: 1.5 + Math.random() * 2});
    spawn += dt;
    if (spawn > Math.max(.75, 1.45 - level * .06) / speed){
      spawn = 0; const r = Math.random();
      objects.push({x: 50 + Math.random() * (W - 100), y: -30, ph: Math.random() * 6, type: !snow && r < .14 ? "ice" : r < .28 ? "heart" : r < .32 ? "star" : "gift"});
    }
    for (const o of objects){
      o.y += (52 + Math.min(level, 12) * 8) * dt * speed;
      if (magnet > 0 && o.type !== "ice") o.x += (x - o.x) * dt * 3;
      const ox = o.x + Math.sin(o.y / 40 + o.ph) * 12;
      if (!o.done && o.y > SY - 55 && o.y < SY + 40 && Math.abs(ox - x) < 72){
        o.done = true;
        if (o.type === "ice"){ lives--; combo = 0; shake = .3; burst(ox, o.y, "#bfe6ff", 16); pop(ox, o.y - 30, "Brrr!"); chime(false); }
        else if (o.type === "star"){ magnet = 6; burst(ox, o.y, "#ffd76a", 18); pop(ox, o.y - 30, "Magnet!"); chime(); }
        else {
          combo++; const m = 1 + Math.floor(combo / 5), pts = (o.type === "heart" ? 25 : 10) * m;
          score += pts; if (o.type === "heart") lives = Math.min(6, lives + 1);
          burst(ox, o.y, o.type === "heart" ? "#ff5a76" : "#ffd76a", 10); pop(ox, o.y - 30, "+" + pts); chime();
        }
      } else if (!o.done && o.y > H + 20){
        o.done = true;
        if (o.type !== "ice" && o.type !== "star"){ combo = 0; if (snow && speed > 1) lives--; }
      }
    }
    objects = objects.filter(o => !o.done);
    for (const p of parts){ p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; p.life -= dt * 1.4; }
    parts = parts.filter(p => p.life > 0);
    for (const p of pops){ p.y -= 40 * dt; p.life -= dt; }
    pops = pops.filter(p => p.life > 0);
    status.textContent = "Score " + score + " · Lives " + Math.max(0, lives) + " · Level " + level;
    draw(t);
    if (lives <= 0 || t - started > 90000){
      active = false;
      status.textContent = "Happy holidays! Score " + score + " · Best " + best((snow ? "snow" : "express") + "-" + speed, score);
      return;
    }
    frame = requestAnimationFrame(tick);
  }
  function reset(){
    cancelAnimationFrame(frame);
    score = 0; lives = 6; level = 1; combo = 0; magnet = 0; shake = 0;
    objects = []; parts = []; pops = []; x = tx = W / 2; vx = 0; spawn = 0; keys.clear();
    last = started = performance.now(); active = true;
    frame = requestAnimationFrame(tick);
  }
  button("Easy", () => { speed = .75; reset(); });
  button("Play", () => { speed = 1; reset(); });
  button("Challenge", () => { speed = 1.35; reset(); });
  button("Pause", () => { active = false; cancelAnimationFrame(frame); status.textContent = "Paused. Press Play to start a new round."; });
  status.textContent = "Drag on the sky to fly, or use the arrows. Catch ⭐ for a gift magnet. Press Play.";
  draw();
  clean = () => { active = false; cancelAnimationFrame(frame); bg.onload = avatar.onload = null; keys.clear(); window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", blur); };
}
function puzzle(){let n=3,art=0,board=[],moves=0,drag=null;const select=document.createElement("select");select.setAttribute("aria-label","Choose artwork");ART.forEach((a,i)=>{let o=document.createElement("option");o.value=i;o.textContent=a.name;select.append(o)});options.append(select);select.onchange=()=>{art=Number(select.value);reset(n)};let grid=document.createElement("div");grid.className="puzzle";play.append(grid);let preview=button("Show original",()=>{let p=play.querySelector(".reveal");if(p)p.remove();else{p=document.createElement("div");p.className="reveal";p.append(image(ART[art]));play.append(p)}},options);
function neighbors(i){return [i>=n?i-n:-1,i<n*(n-1)?i+n:-1,i%n?i-1:-1,i%n<n-1?i+1:-1].filter(x=>x>=0)}
function reset(k){n=k;moves=0;board=Array.from({length:n*n},(_,i)=>i);let blank=board.length-1;for(let j=0;j<(n===3?14:n===4?40:85);j++){let a=neighbors(blank),i=a[Math.floor(Math.random()*a.length)];[board[i],board[blank]]=[board[blank],board[i]];blank=i}if(board.every((v,i)=>v===i)){let i=neighbors(blank)[0];[board[i],board[blank]]=[board[blank],board[i]]}play.querySelector(".reveal")?.remove();render()}
function slide(i){const blank=board.indexOf(n*n-1);if(board.every((v,j)=>v===j)||i===blank)return false;let step=0;if(Math.floor(i/n)===Math.floor(blank/n))step=i<blank?1:-1;else if(i%n===blank%n)step=i<blank?n:-n;else return false;for(let j=blank;j!==i;j-=step)board[j]=board[j-step];board[i]=n*n-1;moves++;chime();render();return true}
function render(){grid.style.gridTemplateColumns="repeat("+n+",minmax(0,1fr))";grid.replaceChildren();let blank=board.indexOf(n*n-1),solved=board.every((v,i)=>v===i);board.forEach((v,i)=>{let b=button("",()=>slide(i),grid);b.className="piece"+(v===n*n-1&&!solved?" blank":"");b.setAttribute("aria-label",v===n*n-1&&!solved?"Empty tile":"Tile "+(v+1));if(v!==n*n-1||solved){b.style.backgroundImage='url("'+ART[art].src+'")';b.style.backgroundSize=n*100+"% "+n*100+"%";b.style.backgroundPosition=(v%n)*100/(n-1)+"% "+Math.floor(v/n)*100/(n-1)+"%";b.onpointerdown=e=>{if(solved||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,i,b};b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;const horizontal=Math.abs(dx)>Math.abs(dy);const direction=horizontal?Math.sign(dx):Math.sign(dy);const valid=horizontal?Math.floor(i/n)===Math.floor(blank/n)&&Math.sign(blank-i)===direction:i%n===blank%n&&Math.sign(blank-i)===direction;if(valid){const limit=b.clientWidth*.85;b.style.transform=horizontal?"translateX("+Math.max(-limit,Math.min(limit,dx))+"px)":"translateY("+Math.max(-limit,Math.min(limit,dy))+"px)";b.style.zIndex="2"}else b.style.transform=""};b.onpointerup=e=>{if(drag?.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;b.style.transform="";b.style.zIndex="";if(Math.max(Math.abs(dx),Math.abs(dy))>12){e.preventDefault();let horiz=Math.abs(dx)>Math.abs(dy);if(horiz?Math.floor(i/n)===Math.floor(blank/n)&&Math.sign(dx)===Math.sign(blank-i):i%n===blank%n&&Math.sign(dy)===Math.sign(blank-i)){slide(i)}else{b.onclick=()=>{};setTimeout(()=>{b.onclick=()=>slide(i)},350)}}};b.onpointercancel=()=>{drag=null;b.style.transform="";b.style.zIndex=""}}else b.disabled=true});status.textContent=solved?"Solved! "+moves+" moves · Best "+best("puzzle-"+n+"-"+art,moves,true):"Moves: "+moves+" · Tap or swipe tiles toward the empty space"}

button("3 × 3",()=>reset(3));button("4 × 4",()=>reset(4));button("5 × 5",()=>reset(5));button("Shuffle",()=>reset(n));reset(3)}
function advent(){let opened=new Set();try{opened=new Set(JSON.parse(localStorage.getItem("r46-doors")||"[]"))}catch{}let now=new Date(),today=now.getMonth()===11?Math.min(24,now.getDate()):24,preview=false;let grid=document.createElement("div");grid.className="doors";play.append(grid);let reveal=document.createElement("div");reveal.className="reveal";play.append(reveal);const messages=["A little kindness goes a long way.","Make time for a smile.","Enjoy the sparkle.","Send someone a happy thought.","Take a moment for wonder.","Share a little joy.","Make something with love.","Find magic in the ordinary."];function render(){grid.replaceChildren();for(let d=1;d<=24;d++){let a=ART[(d-1)%ART.length],b=button(String(d),()=>{if(!preview&&d>today)return;opened.add(d);try{localStorage.setItem("r46-doors",JSON.stringify([...opened]))}catch{}let p=document.createElement("p");p.textContent="Day "+d+" · "+messages[(d-1)%messages.length];reveal.replaceChildren(image(a),p);chime();render()},grid);b.className="door"+(opened.has(d)?" open":"");b.disabled=!preview&&d>today;b.setAttribute("aria-label","Day "+d+(b.disabled?", locked":""));if(opened.has(d)&&!b.disabled)b.replaceChildren(image(a))}status.textContent=preview?"Preview mode: all 24 doors are openable.":"Open today’s door or revisit a previous day."}button("Preview all 24 days",()=>{preview=!preview;render()});render()}

const musicButton=$("music");let music=null;musicButton.onclick=async()=>{if(!music){music=new Audio("assets/music/christmas.mp3");music.loop=true;music.volume=.35}if(!music.paused){music.pause();musicButton.textContent="Music: off";musicButton.setAttribute("aria-pressed","false");return}try{await music.play();musicButton.textContent="Music: on";musicButton.setAttribute("aria-pressed","true")}catch{musicButton.textContent="Music unavailable — song not uploaded";musicButton.setAttribute("aria-pressed","false")}};
