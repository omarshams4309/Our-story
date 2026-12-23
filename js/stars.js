/* =========================================================
   STARS & BACKGROUND ANIMATION
========================================================= */
const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d", { alpha: true });
let nebulaGradient = null;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Rebuild the expensive nebula gradient only when the viewport changes.
    nebulaGradient = ctx.createRadialGradient(
        canvas.width * 0.65,
        canvas.height * 0.30,
        0,
        canvas.width * 0.65,
        canvas.height * 0.30,
        500
    );
    nebulaGradient.addColorStop(0, "rgba(90,130,255,0.08)");
    nebulaGradient.addColorStop(0.5, "rgba(90,130,255,0.03)");
    nebulaGradient.addColorStop(1, "rgba(90,130,255,0)");
}

resize();
window.addEventListener("resize", resize);

// ---------------------------
// Star Class
// ---------------------------

class Star {

    constructor() {

        this.reset();

    }

    reset() {

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        const r = Math.random();

if (r < 0.88) {

    this.radius = Math.random() * 0.7 + 0.25;
    this.type = "tiny";

} else if (r < 0.995) {

    this.radius = Math.random() * 0.8 + 1;
    this.type = "medium";

} else {

    this.radius = 1.2;
    this.type = "hero";

}

        this.opacity = Math.random() * 0.5 + 0.4;

        this.speed = Math.random() * 0.003 + 0.0003;

    }

    update() {

        this.opacity += this.speed;

        if (this.opacity >= 1 || this.opacity <= 0.2) {

            this.speed *= -1;

        }

    }

    draw() {

        if (this.type === "hero") {

    ctx.save();

    ctx.translate(this.x, this.y);

    ctx.strokeStyle = `rgba(255,245,210,${this.opacity})`;

    ctx.lineWidth = 1.2;

    ctx.shadowBlur = 8;

    ctx.shadowColor = "rgba(255,255,255,0.7)";

    // Outer glow
const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 10);

glow.addColorStop(0, `rgba(255,255,255,${this.opacity * 0.7})`);
glow.addColorStop(0.25, `rgba(220,235,255,${this.opacity * 0.25})`);
glow.addColorStop(1, "rgba(0,0,0,0)");

ctx.fillStyle = glow;

ctx.beginPath();
ctx.arc(0, 0, 10, 0, Math.PI * 2);
ctx.fill();

// Bright core
ctx.beginPath();

ctx.fillStyle = "#ffffff";

ctx.arc(0, 0, 1.2, 0, Math.PI * 2);

ctx.fill();

    ctx.restore();

}
else {

    let color;

    switch (this.type) {

        case "tiny":
            color = `rgba(255,255,255,${this.opacity})`;
            break;

        case "medium":
            color = `rgba(220,235,255,${this.opacity})`;
            break;

    }

    ctx.fillStyle = color;

    // Tiny stars do not need a canvas shadow; avoiding shadowBlur here
    // removes a major per-frame GPU/CPU cost on mobile devices.
    if (this.type === "medium") {
        ctx.shadowBlur = 3;
        ctx.shadowColor = color;
    }

    ctx.beginPath();

    ctx.arc(
        this.x,
        this.y,
        this.radius,
        0,
        Math.PI * 2
    );

    ctx.fill();

}
}

}

// ---------------------------
// Create Stars
// ---------------------------
class ShootingStar {

    constructor() {

        this.reset();

    }

    reset() {

        const side = Math.random();

if(side < 0.5){

    // Top edge
    this.x = Math.random()*canvas.width;
    this.y = -40;

}else{

    // Left edge
    this.x = -40;
    this.y = Math.random()*canvas.height*0.35;

}

        this.length = 100 + Math.random() * 180;

this.speed = 12 + Math.random() * 12;

// Random angle between 25° and 55°
this.angle = (25 + Math.random()*20) * Math.PI/180;

        this.opacity = 0;

        this.wait = 600 + Math.random() * 900;

        this.active = false;

    }

    update() {

        if (!this.active) {

            this.wait--;

            if (this.wait <= 0) {

                this.active = true;

                this.opacity = 1;

            }

            return;

        }

        this.x += Math.cos(this.angle) * this.speed;

        this.y += Math.sin(this.angle) * this.speed;

       this.opacity -= 0.004;

        if (this.opacity <= 0) {

            this.reset();

        }

    }

    draw() {

    if (!this.active) return;

    ctx.save();

    // Tail end
    const tailX = this.x - Math.cos(this.angle) * this.length;
    const tailY = this.y - Math.sin(this.angle) * this.length;

    // Gradient tail
    const gradient = ctx.createLinearGradient(
        this.x,
        this.y,
        tailX,
        tailY
    );

    gradient.addColorStop(0, `rgba(255,255,255,${this.opacity})`);
gradient.addColorStop(0.1, `rgba(220,235,255,${this.opacity})`);
gradient.addColorStop(0.45, `rgba(160,200,255,${this.opacity * 0.35})`);
gradient.addColorStop(1, "rgba(255,255,255,0)");

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1.8;
    ctx.lineCap = "round";

    ctx.shadowBlur = 8;
    ctx.shadowColor = "rgba(255,255,255,0.65)";

    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();

    // Bright head
    const headGlow = ctx.createRadialGradient(
    this.x,
    this.y,
    0,
    this.x,
    this.y,
    8
);

headGlow.addColorStop(0, "#ffffff");
headGlow.addColorStop(0.3, "rgba(220,235,255,0.9)");
headGlow.addColorStop(1, "rgba(255,255,255,0)");

ctx.fillStyle = headGlow;

ctx.beginPath();
ctx.arc(this.x, this.y, 8, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.fillStyle = "#ffffff";
ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
ctx.fill();

    ctx.restore();

}

}
const stars = [];
const shootingStars = [];
const isSmallScreen = window.innerWidth < 700;
const starCount = isSmallScreen ? 260 : 360;

for(let i = 0; i < 3; i++){

    shootingStars.push(new ShootingStar());

}

for (let i = 0; i < starCount; i++) {

    stars.push(new Star());

}

// ---------------------------
// Animation Loop
// ---------------------------

function drawNebula(){
    if (!nebulaGradient) return;
    ctx.fillStyle = nebulaGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawNebula();

    stars.forEach(star => {

        star.update();

        star.draw();

    });

    // Shooting Star
    shootingStars.forEach(star => {
        star.update();
        star.draw();
    });

    requestAnimationFrame(animate);

}

animate();