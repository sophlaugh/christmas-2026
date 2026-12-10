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
function puzzle() {
  let n = 3, art = 0, board = [], moves = 0, drag = null, tiles = [];
  let startTime = 0, timer = 0, snowFrame = 0, shuffleFrame = 0, generation = 0, ready = false, tones = [];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.getElementById("pz-style")) {
    const s = document.createElement("style");
    s.id = "pz-style";
    s.textContent = '.pz{position:relative;display:block;width:100%;max-width:520px;margin:0 auto;aspect-ratio:1;border-radius:14px;overflow:hidden;background:rgba(140,25,40,.14);box-shadow:0 12px 30px rgba(90,10,25,.28);touch-action:none;border:0;padding:0}.pz .piece{position:absolute;left:0;top:0;margin:0;padding:0;border:0;min-width:0;min-height:0;aspect-ratio:auto;border-radius:6px;background-repeat:no-repeat;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.75);transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-radius .5s;cursor:grab;outline:0}.pz .piece:focus-visible{outline:3px solid #175ccc;outline-offset:-3px}.pz .piece.home{box-shadow:inset 0 0 0 2.5px rgba(255,210,100,.95)}.pz .piece.glint{animation:pzglint .7s}@keyframes pzglint{40%{filter:brightness(1.4) saturate(1.2)}}.pz.done .piece{border-radius:0;box-shadow:none}.pz .peek{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;opacity:0;transition:opacity .35s;pointer-events:none;z-index:5}.pz .peek.on{opacity:.92}.pz canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none;border:0;background:transparent;border-radius:0;pointer-events:none;z-index:6}@media (prefers-reduced-motion:reduce){.pz .piece,.pz .peek{transition:none}.pz .piece.glint{animation:none}}';
    document.head.append(s);
  }
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Choose artwork");
  ART.forEach((a, i) => {
    const o = document.createElement("option");
    o.value = i; o.textContent = a.name; select.append(o);
  });
  options.append(select);
  select.onchange = () => { art = Number(select.value); reset(n); };
  const grid = document.createElement("div");
  grid.className = "puzzle pz";
  play.append(grid);
  const peek = document.createElement("img");
  peek.className = "peek"; peek.alt = "";
  const fx = document.createElement("canvas");
  const g = fx.getContext("2d");
  const preview = button("Show original", () => {
    const on = peek.classList.toggle("on");
    preview.textContent = on ? "Hide original" : "Show original";
    preview.setAttribute("aria-pressed", String(on));
  }, options);
  preview.setAttribute("aria-pressed","false");
  const clock = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  const pos = (i, dx = 0, dy = 0) => "translate(calc(" + (i % n)*100 + "% + " + dx + "px), calc(" + Math.floor(i/n)*100 + "% + " + dy + "px))";
  function neighbors(i) {
    return [i >= n ? i - n : -1, i < n * (n - 1) ? i + n : -1, i % n ? i - 1 : -1, i % n < n - 1 ? i + 1 : -1].filter(x => x >= 0);
  }
  function line(i) {
    const b = board.indexOf(n * n - 1);
    if (i === b || i < 0) return null;
    let step;
    if (Math.floor(i / n) === Math.floor(b / n)) step = i < b ? 1 : -1;
    else if (i % n === b % n) step = i < b ? n : -n;
    else return null;
    const cells = [];
    for (let j = i; j !== b; j += step) cells.push(j);
    return { axis: Math.abs(step) === 1 ? "x" : "y", dir: Math.sign(step), step, cells };
  }
  function build() {
    grid.replaceChildren(); tiles = [];
    const src = ART[art].src, round = generation;
    peek.src = src;
    grid.style.aspectRatio = "1";
    const im = new Image();
    im.onload = () => { if (generation === round && grid.isConnected) grid.style.aspectRatio = im.naturalWidth + " / " + im.naturalHeight; };
    im.src = src;
    for (let v = 0; v < n * n; v++) {
      const t = document.createElement("button");
      t.type = "button"; t.className = "piece";
      t.style.width = 100 / n + "%"; t.style.height = 100 / n + "%";
      t.style.backgroundImage = 'url("' + src + '")';
      t.style.backgroundSize = n * 100 + "% " + n * 100 + "%";
      t.style.backgroundPosition = (v % n) * 100 / (n - 1) + "% " + Math.floor(v / n) * 100 / (n - 1) + "%";
      if (v === n * n - 1) {
        t.style.opacity = "0"; t.disabled = true; t.tabIndex = -1; t.setAttribute("aria-hidden", "true");
      } else wire(t, v);
      tiles[v] = t; grid.append(t);
    }
    grid.append(peek, fx); place(false);
  }
  function place(sweep) {
    board.forEach((v, i) => {
      const t = tiles[v];
      t.style.transitionDuration = sweep && !still ? ".65s" : "";
      t.style.transitionDelay = sweep && !still ? (Math.random() * .3).toFixed(2) + "s" : "0s";
      t.style.transform = pos(i);
      const home = v === i && v !== n * n - 1;
      t.classList.toggle("home", home);
      if (v !== n * n - 1) t.setAttribute("aria-label", "Tile " + (v + 1) + (home ? ", in place" : ""));
    });
  }
  const nudge = t => { if (!still && t.animate) t.animate([{ translate: "0 0" }, { translate: "5px 0" }, { translate: "-5px 0" }, { translate: "0 0" }], { duration: 240 }); };
  function wire(t, v) {
    const settle = cells => cells.forEach(j => { tiles[board[j]].style.transition = ""; });
    t.onpointerdown = e => {
      if (!ready || drag || grid.classList.contains("done") || e.button !== 0) return;
      const i = board.indexOf(v);
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, i, chain: line(i), moved: 0 };
      t.setPointerCapture(e.pointerId);
    };
    t.onpointermove = e => {
      if (drag?.id !== e.pointerId || !drag.chain) return;
      const { axis, dir, cells } = drag.chain;
      const size = t.getBoundingClientRect()[axis === "x" ? "width" : "height"];
      const raw = axis === "x" ? e.clientX - drag.x : e.clientY - drag.y;
      const d = Math.max(0, Math.min(size, raw * dir)) * dir;
      for (const j of cells) {
        const el = tiles[board[j]]; el.style.transition = "none";
        el.style.transform = pos(j, axis === "x" ? d : 0, axis === "y" ? d : 0);
      }
      drag.moved = Math.abs(d) / size;
    };
    t.onpointerup = e => {
      if (drag?.id !== e.pointerId) return;
      const d = drag, dist = Math.hypot(e.clientX - d.x, e.clientY - d.y);
      drag = null;
      if (d.chain) settle(d.chain.cells);
      if (dist < 12 || d.moved > .3) { if (!slide(d.i)) { place(false); nudge(t); } }
      else place(false);
    };
    t.onpointercancel = t.onlostpointercapture = e => {
      if (drag?.id !== e.pointerId) return;
      if (drag.chain) settle(drag.chain.cells);
      drag = null; place(false);
    };
    t.onclick = e => { if (e.detail === 0 && !slide(board.indexOf(v))) nudge(t); };
  }
  function slide(i) {
    if (!ready || grid.classList.contains("done")) return false;
    const ln = line(i);
    if (!ln) return false;
    const b = board.indexOf(n * n - 1);
    const before = board.map((v, j) => v === j);
    for (let j = b; j !== i; j -= ln.step) board[j] = board[j - ln.step];
    board[i] = n * n - 1; moves++;
    if (!startTime) {
      startTime = performance.now();
      timer = setInterval(() => { if (!grid.isConnected) return clearInterval(timer); updateStatus(); }, 1000);
    }
    chime(); place(false);
    board.forEach((v, j) => {
      if (v === j && !before[j] && v !== n * n - 1) {
        const t = tiles[v]; t.classList.remove("glint"); void t.offsetWidth; t.classList.add("glint");
      }
    });
    if (board.every((v, j) => v === j)) win(); else updateStatus();
    return true;
  }
  function updateStatus() {
    const placed = board.filter((v, i) => v === i && v !== n * n - 1).length;
    const secs = startTime ? Math.floor((performance.now() - startTime) / 1000) : 0;
    status.textContent = moves === 0
      ? "Tap or swipe a tile toward the empty space · " + placed + " of " + (n * n - 1) + " in place"
      : "Moves " + moves + " · " + clock(secs) + " · " + placed + " of " + (n * n - 1) + " in place";
  }
  function win() {
    clearInterval(timer); grid.classList.add("done"); peek.classList.remove("on");
    preview.textContent = "Show original"; preview.setAttribute("aria-pressed","false");
    const last = tiles[n * n - 1];
    last.style.transition = still ? "none" : "opacity .8s .25s"; last.style.opacity = "1";
    const secs = Math.round((performance.now() - startTime) / 1000);
    status.textContent = "Solved! " + moves + " moves in " + clock(secs) + " · Best " + best("puzzle-" + n + "-" + art, moves, true) + " moves";
    tones = [0, 180, 380].map(d => setTimeout(() => chime(), d));
    if (!still) celebrate();
  }
  function celebrate() {
    const r = grid.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2), W = r.width, H = r.height;
    fx.width = Math.round(W * dpr); fx.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sparks = Array.from({ length: 70 }, () => {
      const a = Math.random() * 6.28, s = 80 + Math.random() * 260;
      return { x: W / 2, y: H / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, gold: Math.random() < .6 };
    });
    const snow = Array.from({ length: 60 }, () => ({ x: Math.random() * W, y: -Math.random() * H, r: 1 + Math.random() * 2.6, s: 18 + Math.random() * 40, d: Math.random() * 6 }));
    let lastT = performance.now(); const begin = lastT;
    const loop = t => {
      if (!grid.isConnected || !grid.classList.contains("done")) { g.clearRect(0, 0, W, H); return; }
      const dt = Math.min(.05, (t - lastT) / 1000); lastT = t;
      g.clearRect(0, 0, W, H);
      const glow = Math.max(0, 1 - (t - begin) / 1500);
      if (glow) { g.fillStyle = "rgba(255,220,140," + (.35 * glow) + ")"; g.fillRect(0, 0, W, H); }
      for (const p of sparks) {
        if (p.life <= 0) continue;
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; p.life -= dt * .9;
        g.globalAlpha = Math.max(0, p.life); g.fillStyle = p.gold ? "#ffd76a" : "#fff";
        g.beginPath(); g.arc(p.x, p.y, 2.3, 0, 6.28); g.fill();
      }
      g.globalAlpha = .9; g.fillStyle = "#fff";
      for (const f of snow) {
        f.y += f.s * dt;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        g.beginPath(); g.arc(f.x + Math.sin(t / 1000 + f.d) * 8, f.y, f.r, 0, 6.28); g.fill();
      }
      g.globalAlpha = 1; snowFrame = requestAnimationFrame(loop);
    };
    snowFrame = requestAnimationFrame(loop);
  }
  function stopSnow() { cancelAnimationFrame(snowFrame); g.setTransform(1,0,0,1,0,0); g.clearRect(0, 0, fx.width, fx.height); }
  function stopRound() { ready = false; drag = null; generation++; clearInterval(timer); cancelAnimationFrame(shuffleFrame); tones.forEach(clearTimeout); tones = []; stopSnow(); }
  function reset(k) {
    stopRound(); n = k; moves = 0; startTime = 0;
    grid.classList.remove("done"); peek.classList.remove("on");
    preview.textContent = "Show original"; preview.setAttribute("aria-pressed","false");
    board = Array.from({ length: n * n }, (_, i) => i);
    build();
    let blank = board.length - 1;
    for (let j = 0; j < (n === 3 ? 14 : n === 4 ? 40 : 85); j++) {
      const a = neighbors(blank), i = a[Math.floor(Math.random() * a.length)];
      [board[i], board[blank]] = [board[blank], board[i]]; blank = i;
    }
    if (board.every((v, i) => v === i)) {
      const i = neighbors(blank)[0]; [board[i], board[blank]] = [board[blank], board[i]];
    }
    const round = generation;
    const finish = () => { if (round !== generation || !grid.isConnected) return; place(false); ready = true; };
    if (still) finish();
    else shuffleFrame = requestAnimationFrame(() => { shuffleFrame = requestAnimationFrame(() => { if (round !== generation || !grid.isConnected) return; place(true); tones.push(setTimeout(finish, 1000)); }); });
    updateStatus();
  }
  button("3 × 3", () => reset(3));
  button("4 × 4", () => reset(4));
  button("5 × 5", () => reset(5));
  button("Shuffle", () => reset(n));
  clean = stopRound;
  reset(3);
}
function advent(){let opened=new Set();try{opened=new Set(JSON.parse(localStorage.getItem("r46-doors")||"[]"))}catch{}let now=new Date(),today=now.getMonth()===11?Math.min(24,now.getDate()):24,preview=false;let grid=document.createElement("div");grid.className="doors";play.append(grid);let reveal=document.createElement("div");reveal.className="reveal";play.append(reveal);const messages=["A little kindness goes a long way.","Make time for a smile.","Enjoy the sparkle.","Send someone a happy thought.","Take a moment for wonder.","Share a little joy.","Make something with love.","Find magic in the ordinary."];function render(){grid.replaceChildren();for(let d=1;d<=24;d++){let a=ART[(d-1)%ART.length],b=button(String(d),()=>{if(!preview&&d>today)return;opened.add(d);try{localStorage.setItem("r46-doors",JSON.stringify([...opened]))}catch{}let p=document.createElement("p");p.textContent="Day "+d+" · "+messages[(d-1)%messages.length];reveal.replaceChildren(image(a),p);chime();render()},grid);b.className="door"+(opened.has(d)?" open":"");b.disabled=!preview&&d>today;b.setAttribute("aria-label","Day "+d+(b.disabled?", locked":""));if(opened.has(d)&&!b.disabled)b.replaceChildren(image(a))}status.textContent=preview?"Preview mode: all 24 doors are openable.":"Open today’s door or revisit a previous day."}button("Preview all 24 days",()=>{preview=!preview;render()});render()}

const musicButton=$("music");let music=null;musicButton.onclick=async()=>{if(!music){music=new Audio("assets/music/christmas.mp3");music.loop=true;music.volume=.35}if(!music.paused){music.pause();musicButton.textContent="Music: off";musicButton.setAttribute("aria-pressed","false");return}try{await music.play();musicButton.textContent="Music: on";musicButton.setAttribute("aria-pressed","true")}catch{musicButton.textContent="Music unavailable — song not uploaded";musicButton.setAttribute("aria-pressed","false")}};
