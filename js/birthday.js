/* =========================================================
   BIRTHDAY EVENT EXPERIENCE
   Based on the Claude birthday prototype.
   All selectors are namespaced to avoid conflicts
   with the main website.
========================================================= */

/* =========================================================
   ELEMENTS
========================================================= */

const birthdayExperience =
    document.getElementById("birthdayExperience");

const birthdayIntroScene =
    document.getElementById("birthdayIntroScene");

const birthdayCakeScene =
    document.getElementById("birthdayCakeScene");

const birthdayAgeScene =
    document.getElementById("birthdayAgeScene");

const birthdayGreetingScene =
    document.getElementById("birthdayGreetingScene");

const birthdayBeginButton =
    document.getElementById("birthdayBeginButton");

const birthdayBlowButton =
    document.getElementById("birthdayBlowButton");

const birthdayWishText =
    document.getElementById("birthdayWishText");

const birthdayCakeElement =
    document.getElementById("birthdayCakeElement");

const birthdayCandles =
    document.querySelectorAll("#birthdayCakeElement .birthdayCandle");

const birthdayDigitSix =
    document.getElementById("birthdayDigitSix");

const birthdayDigitSeven =
    document.getElementById("birthdayDigitSeven");

const birthdayChangingDigit =
    document.getElementById("birthdayChangingDigit");

const birthdayTransitionFlash =
    document.getElementById("birthdayTransitionFlash");

const birthdayRestartButton =
    document.getElementById("birthdayRestartButton");

const birthdayAmbientGlow =
    document.getElementById("birthdayAmbientGlow");

const birthdayParticleCanvas =
    document.getElementById("birthdayParticleCanvas");

const birthdayParticleCtx =
    birthdayParticleCanvas.getContext("2d");

const birthdayStarsContainer =
    document.getElementById("birthdayStars");

const birthdayBackButton =
    document.getElementById("birthdayExperienceBack");

/* =========================================================
   SAFETY CHECK
   Prevent the script from crashing the main website
   if the birthday HTML is missing.
========================================================= */

if (
    !birthdayExperience ||
    !birthdayIntroScene ||
    !birthdayCakeScene ||
    !birthdayAgeScene ||
    !birthdayGreetingScene ||
    !birthdayBeginButton ||
    !birthdayBlowButton ||
    !birthdayWishText ||
    !birthdayCakeElement ||
    !birthdayDigitSix ||
    !birthdayDigitSeven ||
    !birthdayChangingDigit ||
    !birthdayTransitionFlash ||
    !birthdayRestartButton ||
    !birthdayAmbientGlow ||
    !birthdayParticleCanvas ||
    !birthdayParticleCtx ||
    !birthdayStarsContainer
) {
    console.warn(
        "Birthday Event: required elements were not found."
    );
}

/* =========================================================
   STAR FIELD
========================================================= */

function createBirthdayStars() {

    if (!birthdayStarsContainer) return;

    birthdayStarsContainer.innerHTML = "";

    const count =
        window.innerWidth < 600 ? 110 : 190;

    for (let i = 0; i < count; i++) {

        const star =
            document.createElement("div");

        const isBig =
            Math.random() > 0.93;

        star.className =
            isBig
                ? "birthdayStar birthdayStarBig"
                : "birthdayStar";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.setProperty(
            "--birthdayStarDuration",
            (2.4 + Math.random() * 4.5) + "s"
        );

        star.style.animationDelay =
            (-Math.random() * 5) + "s";

        const size =
            isBig
                ? (2.4 + Math.random())
                : (1 + Math.random() * 1.1);

        star.style.width =
            size + "px";

        star.style.height =
            size + "px";

        birthdayStarsContainer.appendChild(star);
    }
}

createBirthdayStars();

let birthdayStarResizeTimer = null;

window.addEventListener("resize", () => {

    clearTimeout(birthdayStarResizeTimer);

    birthdayStarResizeTimer =
        setTimeout(() => {
            createBirthdayStars();
        }, 300);

});

/* =========================================================
   SCENE SWITCHING
========================================================= */

function showBirthdayScene(scene) {

    if (!scene) return;

    birthdayExperience
        .querySelectorAll(".birthdayScene")
        .forEach(item => {

            item.classList.remove(
                "birthdaySceneActive"
            );

        });

    scene.classList.add(
        "birthdaySceneActive"
    );
}

/* =========================================================
   BEGIN
========================================================= */

birthdayBeginButton.addEventListener(
    "click",
    () => {

        showBirthdayScene(
            birthdayCakeScene
        );

        setTimeout(() => {

            birthdayWishText.classList.add("visible");

            birthdayBlowButton.classList.add("visible");

        }, 1300);

    }
);

/* =========================================================
   BLOW CANDLES
========================================================= */

let birthdayCandlesBlown =
    false;

birthdayBlowButton.addEventListener(
    "click",
    blowBirthdayCandles
);

function blowBirthdayCandles() {

    if (birthdayCandlesBlown) {
        return;
    }

    birthdayCandlesBlown = true;

    birthdayBlowButton.classList.remove("visible");

   birthdayWishText.classList.remove("visible");

    birthdayCakeElement.classList.add(
        "birthdayCandlesBlownOut"
    );

    birthdayCandles.forEach(
        (candle, index) => {

            setTimeout(() => {

                candle.classList.add("birthdayOff");

            }, index * 150);

        }
    );

    setTimeout(
        beginBirthdayAgeReveal,
        1700
    );
}

/* =========================================================
   AGE REVEAL
========================================================= */

function beginBirthdayAgeReveal() {

    showBirthdayScene(
        birthdayAgeScene
    );

    setTimeout(() => {

        startBirthdayParticleTransformation();

    }, 900);
}

/* =========================================================
   CANVAS SETUP
========================================================= */

let birthdayCanvasWidth = 0;
let birthdayCanvasHeight = 0;

function resizeBirthdayCanvas() {

    const ratio =
        Math.min(window.devicePixelRatio || 1, 1.5);

    birthdayCanvasWidth =
        window.innerWidth;

    birthdayCanvasHeight =
        window.innerHeight;

    birthdayParticleCanvas.width =
        birthdayCanvasWidth * ratio;

    birthdayParticleCanvas.height =
        birthdayCanvasHeight * ratio;

    birthdayParticleCanvas.style.width =
        birthdayCanvasWidth + "px";

    birthdayParticleCanvas.style.height =
        birthdayCanvasHeight + "px";

    birthdayParticleCtx.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );
}

resizeBirthdayCanvas();

window.addEventListener(
    "resize",
    resizeBirthdayCanvas
);

/* =========================================================
   PARTICLE SYSTEM
========================================================= */

let birthdayParticles = [];

let birthdayAnimationFrame =
    null;

// Reusable particle glow. Creating this once is much cheaper than
// applying canvas shadowBlur to every particle on every frame.
const birthdayParticleGlowSprite = document.createElement("canvas");
birthdayParticleGlowSprite.width = 24;
birthdayParticleGlowSprite.height = 24;
const birthdayParticleGlowCtx = birthdayParticleGlowSprite.getContext("2d");
const birthdayParticleGlowGradient =
    birthdayParticleGlowCtx.createRadialGradient(12, 12, 0, 12, 12, 12);
birthdayParticleGlowGradient.addColorStop(0, "rgba(255,244,214,1)");
birthdayParticleGlowGradient.addColorStop(0.22, "rgba(255,238,195,.92)");
birthdayParticleGlowGradient.addColorStop(0.55, "rgba(255,225,175,.38)");
birthdayParticleGlowGradient.addColorStop(1, "rgba(255,225,175,0)");
birthdayParticleGlowCtx.fillStyle = birthdayParticleGlowGradient;
birthdayParticleGlowCtx.fillRect(0, 0, 24, 24);

/* =========================================================
   CREATE PARTICLES
========================================================= */

function createBirthdayParticles() {

    birthdayParticles = [];

    const count =
        window.innerWidth < 600
            ? 220
            : 340;

    for (let i = 0; i < count; i++) {

        birthdayParticles.push({

            x:
                window.innerWidth / 2 +
                (Math.random() - 0.5) * 90,

            y:
                window.innerHeight / 2 +
                (Math.random() - 0.5) * 160,

            targetX: 0,

            targetY: 0,

            size:
                0.6 +
                Math.random() * 1.6,

            baseAlpha:
                0.55 +
                Math.random() * 0.4,

            angle:
                Math.random() *
                Math.PI *
                2,

            spin:
                (Math.random() - 0.5) *
                0.02,

            radius:
                30 +
                Math.random() * 180,

            twinkle:
                Math.random() *
                Math.PI *
                2

        });
    }
}

/* =========================================================
   TEXT → PARTICLE TARGETS
   Uses the shared 6/7 slot.

   This is important:
   The 6 and 7 occupy the exact same
   birthdayChangingDigit box.
========================================================= */

function getBirthdayDigitTargets(text) {
    const digit = birthdayDigitSeven;

    const rect = digit.getBoundingClientRect();
    const computed = window.getComputedStyle(digit);

    const offscreen = document.createElement("canvas");
    const ctx = offscreen.getContext("2d");

    /*
     * Give the sampling canvas the same dimensions
     * as the actual visible digit.
     */
    offscreen.width = Math.ceil(rect.width);
    offscreen.height = Math.ceil(rect.height);

    ctx.clearRect(
        0,
        0,
        offscreen.width,
        offscreen.height
    );

    /*
     * Use the exact rendered font.
     */
    ctx.font =
        `${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    /*
     * The actual visible digit is centered inside
     * its own box, so sample from the same point.
     */
    ctx.fillText(
        text,
        offscreen.width / 2,
        offscreen.height / 2
    );

    const image =
        ctx.getImageData(
            0,
            0,
            offscreen.width,
            offscreen.height
        );

    const targets = [];

    const spacing =
        window.innerWidth < 600 ? 3 : 4;

    for (
        let y = 0;
        y < offscreen.height;
        y += spacing
    ) {
        for (
            let x = 0;
            x < offscreen.width;
            x += spacing
        ) {

            const index =
                (y * offscreen.width + x) * 4;

            if (image.data[index + 3] > 100) {

                targets.push({
                    x:
                        rect.left +
                        x,

                    y:
                        rect.top +
                        y
                });
            }
        }
    }

    return targets;
}

/* =========================================================
   ASSIGN PARTICLE TARGETS
========================================================= */

function assignBirthdayTargets(targets) {

    if (!targets.length) {
        return;
    }

    birthdayParticles.forEach(
        (particle, index) => {

            const target =
                targets[
                    index %
                    targets.length
                ];

            particle.targetX =
                target.x;

            particle.targetY =
                target.y;

        }
    );
}

/* =========================================================
   PARTICLE ANIMATION
========================================================= */

function animateBirthdayParticles() {

    birthdayParticleCtx.clearRect(
        0,
        0,
        birthdayCanvasWidth,
        birthdayCanvasHeight
    );

    birthdayParticles.forEach(
        particle => {

            particle.angle += 0.011;

            particle.twinkle += 0.05;

            const swirlX =
                Math.cos(
                    particle.angle
                ) *
                particle.radius *
                0.0018;

            const swirlY =
                Math.sin(
                    particle.angle
                ) *
                particle.radius *
                0.0018;

            particle.x +=
                (
                    particle.targetX -
                    particle.x
                ) *
                0.055 +
                swirlX;

            particle.y +=
                (
                    particle.targetY -
                    particle.y
                ) *
                0.055 +
                swirlY;

            const flicker =
                0.75 +
                Math.sin(
                    particle.twinkle
                ) *
                0.25;

            const alpha =
                particle.baseAlpha *
                flicker;

            // Avoid per-particle shadowBlur/save/restore.
            // A tiny pre-rendered glow sprite gives a similar soft look
            // with much less work on mobile GPUs.
            birthdayParticleCtx.globalAlpha = alpha;
            birthdayParticleCtx.drawImage(
                birthdayParticleGlowSprite,
                particle.x - particle.size * 3,
                particle.y - particle.size * 3,
                particle.size * 6,
                particle.size * 6
            );

        }
    );

    birthdayParticleCtx.globalAlpha = 1;

    birthdayAnimationFrame =
        requestAnimationFrame(
            animateBirthdayParticles
        );
}

/* =========================================================
   16 → 17 TRANSFORMATION
========================================================= */

function startBirthdayParticleTransformation() {

    createBirthdayParticles();

    const sixTargets =
        getBirthdayDigitTargets("6");

    assignBirthdayTargets(sixTargets);

    animateBirthdayParticles();

    /* =====================================================
       STAGE 1
       Let the particles settle into the 6 first.
    ===================================================== */

    setTimeout(() => {

        birthdayDigitSix.classList.add(
            "dissolving"
        );

        const rect =
            birthdayChangingDigit.getBoundingClientRect();

        const centerX =
            rect.left + rect.width / 2;

        const centerY =
            rect.top + rect.height / 2;

        birthdayParticles.forEach(particle => {

            const dx =
                particle.x - centerX;

            const dy =
                particle.y - centerY;

            const length =
                Math.sqrt(dx * dx + dy * dy) || 1;

            const nx = dx / length;
            const ny = dy / length;

            /*
             * Outward distance is controlled,
             * rather than random giant explosions.
             */

            const distance =
                180 +
                Math.random() * 220;

            /*
             * Small sideways force creates
             * an elegant orbital movement.
             */

            const tangentX = -ny;
            const tangentY = nx;

            const tangent =
                (Math.random() - .5) * 90;

            particle.targetX =
                centerX +
                nx * distance +
                tangentX * tangent;

            particle.targetY =
                centerY +
                ny * distance +
                tangentY * tangent;

            particle.explodeStrength =
                .75 +
                Math.random() * .35;

        });

    }, 1200);

    /* =====================================================
       STAGE 2
       Particles pause briefly in the air, then
       smoothly reform into the 7.
    ===================================================== */

    setTimeout(() => {

        birthdayTransitionFlash.classList.add(
            "flash"
        );

        const sevenTargets =
            getBirthdayDigitTargets("7");

        assignBirthdayTargets(
            sevenTargets
        );

    }, 2500);

    /* =====================================================
       STAGE 3
       Reveal the real 7 after the particles have
       already formed its shape.
    ===================================================== */

    setTimeout(() => {

        birthdayDigitSeven.classList.add(
            "visible"
        );

    }, 3700);

    /* =====================================================
       STAGE 4
       Softly release the particles into the stars.
    ===================================================== */

    setTimeout(() => {

        const rect =
            birthdayChangingDigit.getBoundingClientRect();

        const centerX =
            rect.left + rect.width / 2;

        const centerY =
            rect.top + rect.height / 2;

        birthdayParticles.forEach(
            particle => {

                const dx =
                    particle.x - centerX;

                const dy =
                    particle.y - centerY;

                const length =
                    Math.sqrt(dx * dx + dy * dy) || 1;

                const nx =
                    dx / length;

                const ny =
                    dy / length;

                const distance =
                    260 +
                    Math.random() * 260;

                particle.targetX =
                    centerX +
                    nx * distance;

                particle.targetY =
                    centerY +
                    ny * distance;

            }
        );

        birthdayAmbientGlow.classList.add(
            "expand"
        );

        birthdayParticleCanvas.style.opacity =
            "0";

    }, 4700);

    /* =====================================================
       STAGE 5
       Greeting.
    ===================================================== */

    setTimeout(() => {

        cancelAnimationFrame(
            birthdayAnimationFrame
        );

        birthdayParticleCtx.clearRect(
            0,
            0,
            birthdayCanvasWidth,
            birthdayCanvasHeight
        );

        birthdayParticleCanvas.style.opacity =
            "1";

        showBirthdayScene(
            birthdayGreetingScene
        );

    }, 6100);
}

/* =========================================================
   RESTART
========================================================= */

birthdayRestartButton.addEventListener(
    "click",
    () => {

        birthdayCandlesBlown =
            false;

        birthdayCakeElement.classList.remove(
            "birthdayCandlesBlownOut"
        );

        birthdayCandles.forEach(
            candle => {

                candle.classList.remove("birthdayOff");

            }
        );

        birthdayWishText.classList.remove("visible"); 

        birthdayBlowButton.classList.remove("visible"); 

        birthdayDigitSix.classList.remove("dissolving");

        birthdayDigitSeven.classList.remove("visible");

        birthdayTransitionFlash.classList.remove("flash");

        birthdayAmbientGlow.classList.remove("expand");

        cancelAnimationFrame(
            birthdayAnimationFrame
        );

        birthdayParticleCtx.clearRect(
            0,
            0,
            birthdayCanvasWidth,
            birthdayCanvasHeight
        );

        showBirthdayScene(
            birthdayIntroScene
        );

    }
);

/* =========================================================
   BACK TO EVENTS
========================================================= */

if (birthdayBackButton) {

    birthdayBackButton.addEventListener(
        "click",
        () => {

            birthdayExperience.classList.remove("active");
            /*
             * Reset the experience so the next time
             * the birthday card is opened it starts
             * from the beginning.
             */

            birthdayCandlesBlown =
                false;

            birthdayCakeElement.classList.remove(
                "birthdayCandlesBlownOut"
            );

            birthdayCandles.forEach(
                candle => {

                    candle.classList.remove(
                        "birthdayCandleOff"
                    );

                }
            );

            birthdayWishText.classList.remove(
                "birthdayWishVisible"
            );

            birthdayBlowButton.classList.remove(
                "birthdayBlowVisible"
            );

            birthdayDigitSix.classList.remove(
                "birthdayDigitDissolving"
            );

            birthdayDigitSeven.classList.remove(
                "birthdayDigitVisible"
            );

            birthdayTransitionFlash.classList.remove(
                "birthdayFlash"
            );

            birthdayAmbientGlow.classList.remove(
                "birthdayAmbientExpand"
            );

            cancelAnimationFrame(
                birthdayAnimationFrame
            );

            birthdayParticleCtx.clearRect(
                0,
                0,
                birthdayCanvasWidth,
                birthdayCanvasHeight
            );

            showBirthdayScene(
                birthdayIntroScene
            );

        }
    );

}

/* =========================================================
   END
========================================================= */