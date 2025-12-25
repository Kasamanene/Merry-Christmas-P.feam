const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// ===== resize =====
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

// ===== ตัวแปร =====
var rockets = [];
var fireworks = [];
var gravity = 0.06;
var range = 80;

// ===== สุ่มสี =====
function randColor() {
  return `hsl(${Math.random() * 360},100%,60%)`;
}

// ===== ยิงจรวด (เหมือนจุดจริง) =====
function launchFirework(x) {
  rockets.push({
    x: x,
    y: canvas.height,
    vx: (Math.random() - 0.5) * 1,
    vy: -(Math.random() * 4 + 9),
    life: Math.random() * 20 + 60,
    color: randColor()
  });
}

// ===== แตกบนฟ้า =====
function explodeFirework(x, y, color) {
  const count = 120;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = Math.random() * 4 + 2;

    fireworks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: range,
      size: Math.random() * 2 + 1,
      color
    });
  }
}

// ===== วาดจรวด =====
function drawRockets() {
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];

    r.x += r.vx;
    r.y += r.vy;
    r.vy += gravity * 0.3;
    r.life--;

    // trail
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillRect(r.x, r.y, 2, 10);

    // ถึงจุดแตก
    if (r.life <= 0 || r.vy >= 0) {
      explodeFirework(r.x, r.y, r.color);
      rockets.splice(i, 1);
    }
  }
}

// ===== วาดเศษพลุ =====
function drawFireworks() {
  ctx.globalCompositeOperation = 'lighter';

  for (let i = fireworks.length - 1; i >= 0; i--) {
    const f = fireworks[i];

    f.x += f.vx;
    f.y += f.vy;
    f.vy += gravity;
    f.life--;

    const alpha = f.life / range;

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
    ctx.fillStyle = f.color
      .replace(')', `,${alpha})`)
      .replace('hsl', 'hsla');
    ctx.fill();

    if (f.life <= 0) fireworks.splice(i, 1);
  }

  ctx.globalCompositeOperation = 'source-over';
}

// ===== loop หลัก =====
function animate() {
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; // ควันจาง
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawRockets();
  drawFireworks();

  requestAnimationFrame(animate);
}
animate();
function animate() {
  ctx.fillRect(0,0,canvas.width,canvas.height);

  drawStarChristmasTree(); // ⭐ เพิ่มบรรทัดนี้เท่านั้น

  // โค้ดพลุเดิมของคุณอยู่ต่อจากนี้
}

// ===== คลิก = จุดพลุ =====
canvas.addEventListener('click', e => {
  launchFirework(e.clientX);
});

// ===== พลุอัตโนมัติ (โชว์) =====
setInterval(() => {
  launchFirework(Math.random() * canvas.width);
}, 1200);

/* ===== STAR CHRISTMAS TREE (ADD ONLY) ===== */

const treeStars = [];
const TREE_STAR_COUNT = 700;

function initStarTree(){
  treeStars.length = 0;
  for(let i=0;i<TREE_STAR_COUNT;i++){
    const t = i / TREE_STAR_COUNT;
    treeStars.push({
      t,
      angle: t * Math.PI * 10,
      radius: (1 - t) * 180,
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 300,
      size: Math.random() * 1.4 + 0.6,
      alpha: 0,
      speed: Math.random() * 0.01 + 0.003
    });
  }
}
initStarTree();

function drawStarChristmasTree(){
  const cx = canvas.width / 2;
  const baseY = canvas.height * 0.85;
  const height = canvas.height * 0.65;

  treeStars.forEach(s=>{
    s.angle += s.speed;

    const tx = cx + Math.cos(s.angle) * s.radius;
    const ty = baseY - s.t * height;

    s.x += (tx - s.x) * 0.03;
    s.y += (ty - s.y) * 0.03;
    s.alpha += (1 - s.alpha) * 0.02;

    ctx.save();
    ctx.globalAlpha = s.alpha * 0.8;   // อยู่หลังพลุ
    ctx.shadowColor = "white";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}
const music = document.getElementById("music");

document.querySelector("#startBtn button").onclick = async () => {
  showPoster();

  document.getElementById("startBtn").style.display = "none";

  try {
    music.muted = false;   // 🔓 ปลด mute
    await music.play();   // ▶️ เล่นเสียง
    console.log("Music started");
  } catch (e) {
    console.error("Music error:", e);
    alert("เบราว์เซอร์บล็อกเสียง ❌ ลองเปิดผ่าน Live Server");
  }

  animate();
  setInterval(() => launchFirework(Math.random() * canvas.width), 1200);
};

/* ===== TYPEWRITER LOGIC ===== */
const message = "Merry Christmas P.feam ✨";
const poster = document.getElementById("posterText");
let charIndex = 0;
let typed = false;

function typeWriter(){
  if(charIndex < message.length){
    poster.textContent += message.charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, 90);
  }
}

function showPoster(){
  poster.classList.add("show");
  poster.textContent = "";
  charIndex = 0;
  typeWriter();
  typed = true;
}

function hidePoster(){
  poster.classList.add("hide");
}

/* ===== ตรวจจับพลุแตกใหญ่ ===== */
const originalExplode = explode;
explode = function(x,y,color){
  originalExplode(x,y,color);

  // ถ้ามีพลุแตกใหญ่ครั้งแรก → fade out ข้อความ
  if(typed){
    hidePoster();
    typed = false;
  }
};
