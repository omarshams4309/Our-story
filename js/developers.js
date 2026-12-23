/* =========================================================
   ABOUT THE DEVELOPERS
   CINEMATIC CREDITS + INTERACTIVE FIREWORKS + FINAL MESSAGE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const creditList =
        document.getElementById("developerCreditList");

    const fireworks =
        document.getElementById("developerFireworks");

    const developersSection =
        document.getElementById("developersSection");

    const developerCredits =
        document.getElementById("developerCredits");

    /* =====================================================
       CREDIT DATA
       ===================================================== */

    const credits = [

        {
            role: "CONCEPT",
            name: "Omar Shams",
            description:
                "The person who started this little universe."
        },

        {
            role: "CREATIVE DIRECTION",
            name: "Your Jaan",
            description:
                "The reason every little detail had to feel special."
        },

        {
            role: "STORY",
            name: "Our Story",
            description:
                "Inspired by the moments, memories, chaos and everything between us."
        },

        {
            role: "MAIN CHARACTER",
            name: "Your Husband",
            description:
                "The person this entire little universe was made for."
        },

        {
            role: "IDEA",
            name: "Your Sweetheart",
            description:
                "Because an ordinary birthday message simply wasn't enough."
        },

        {
            role: "DESIGN",
            name: "Your Cute Boyfriend",
            description:
                "Responsible for choosing colours, layouts and questionable design decisions."
        },

        {
            role: "COLOUR CHOICE",
            name: "Your Bestie",
            description:
                "Because apparently every shade had to be exactly right."
        },

        {
            role: "UI / UX",
            name: "Your Kolija",
            description:
                "Making sure every little corner felt like ours."
        },

        {
            role: "CODING",
            name: "Your Mr.Omar and GPT",
            description:
                "Writing, breaking, fixing and rewriting things until they finally worked."
        },

        {
            role: "TECHNICAL ASSISTANCE",
            name: "ChatGPT and Claude",
            description:
                "The unpaid coding partners who survived countless questions."
        },

        {
            role: "DEBUGGING",
            name: "Omar, Claude and GPT",
            description:
                "Because nothing ever works perfectly on the first attempt."
        },

        {
            role: "PRODUCTION",
            name: "Your Baby",
            description:
                "To reach you with this little universe."
        },

        {
            role: "INSTRUMENTS",
            name: "Your husbands PC",
            description:
                "Without it, this little universe would not be so pretty."
        },

        {
            role: "OPTIMIZATION",
            name: "Your Kuchupuchu",
            description:
                "Because giving you a smooth experience is important."
        },

        {
            role: "QUALITY CONTROL",
            name: "Your Jaanu",
            description:
                "Very important, your happiness matters more than the code."
        },

        {
            role: "MEMORIES",
            name: "The Little Moments",
            description:
                "Every picture carrying a tiny piece of our story."
        },

        {
            role: "STORYBOARD",
            name: "Our Memories",
            description:
                "The moments that slowly became chapters."
        },

        {
            role: "INSPIRATION",
            name: "Us",
            description:
                "Nothing here would've existed without the story we created together."
        },

        {
            role: "LATE NIGHT DEVELOPMENT",
            name: "Your Potol",
            description:
                "Built somewhere between sleep, ideas and 'one last change'."
        },

        {
            role: "PERSISTENCE",
            name: "Your Jaanpakhi",
            description:
                "Refusing to leave a bug alone until it surrendered."
        },

        {
            role: "SPECIALIZED WORKER",
            name: "Your Boyfriend",
            description:
                "Becoming a special worker to make you feel special."
        },

        {
            role: "VFX DEPARTMENT",
            name: "Your MAN",
            description:
                "To make the umiverse feel alive and magical."
        },

        {
            role: "FINISHING",
            name: "Your Perfect Partner",
            description:
                "The one who makes everything perfect."
        },

        {
            role: "EMOTIONAL SUPPORT",
            name: "YOU",
            description:
                "The reason behind every ridiculous amount of effort."
        },

        {
            role: "MUSIC",
            name: "Our Playlist",
            description:
                "A collection of songs attached to different pieces of our story."
        },

        {
            role: "TIME",
            name: "Every Second",
            description:
                "Because even ordinary time becomes meaningful when it belongs to us."
        },

        {
            role: "SPECIAL THANKS",
            name: "To Every Memory",
            description:
                "For giving this little universe something worth remembering."
        },

        {
            role: "FINAL CREDIT",
            name: "Your Master",
            description:
                "The person who means more than this website could ever explain."
        },

        {
            role: "AND FINALLY",
            name: "YOU",
            description:
                "The reason this entire thing exists."
        }

    ];

    /* =====================================================
       BUILD CREDITS
       ===================================================== */

    function buildCredits() {

        if (!creditList) return;

        creditList.innerHTML = "";

        credits.forEach((credit) => {

            const group =
                document.createElement("div");

            group.className =
                "developerCreditGroup";

            if (
                credit.role === "FINAL CREDIT" ||
                credit.role === "AND FINALLY"
            ) {
                group.classList.add("specialCredit");
            }

            group.innerHTML = `
                <p class="developerCreditRole">
                    ${credit.role}
                </p>

                <h2 class="developerCreditName">
                    ${credit.name}
                </h2>

                <p class="developerCreditDescription">
                    ${credit.description}
                </p>
            `;

            creditList.appendChild(group);
        });
    }

    /* =====================================================
       FINAL MESSAGE
       ===================================================== */

    let finalMessage = null;

    function createFinalMessage() {

        if (!developersSection || finalMessage) return;

        finalMessage =
            document.createElement("div");

        finalMessage.id =
            "developerFinalMessage";

        finalMessage.innerHTML = `
            <p class="developerFinalEyebrow">
                OVERALL CREDIT
            </p>

            <h1>
                Goes to you.
            </h1>

            <p class="developerFinalText">
                Without you, I wouldn't even think of building this.
            </p>
        `;

        developersSection
            .querySelector("#developersStage")
            .appendChild(finalMessage);
    }

    /* =====================================================
       SHOW FINAL MESSAGE
       ===================================================== */

    function showFinalMessage() {

        if (!finalMessage) return;

        finalMessage.classList.add(
            "visible"
        );
    }

    /* =====================================================
       RESET CREDIT ANIMATION
       ===================================================== */

    function resetCredits() {

        if (!developerCredits) return;

        /*
           Remove the final message state.
        */

        if (finalMessage) {
            finalMessage.classList.remove(
                "visible"
            );
        }

        /*
           Temporarily disable the animation.
           Then force a browser reflow.
           Then restore it.

           This makes the cinematic credits
           restart EVERY time the section opens.
        */

        developerCredits.style.animation = "none";

        void developerCredits.offsetHeight;

        developerCredits.style.animation = "";

        /*
           Make sure the credits return
           to their starting position.
        */

        developerCredits.style.transform =
            "translateX(-50%) translateY(0)";

        void developerCredits.offsetHeight;

        developerCredits.style.transform = "";
    }

    /* =====================================================
       CREDIT ANIMATION FINISHED
       ===================================================== */

    if (developerCredits) {

        developerCredits.addEventListener(
            "animationend",
            (event) => {

                if (
                    event.animationName !==
                    "developerCreditRoll"
                ) {
                    return;
                }

                showFinalMessage();
            }
        );
    }

    /* =====================================================
       DETECT DEVELOPERS SECTION OPENING
       ===================================================== */

    if (developersSection) {

        let wasActive =
            developersSection.classList.contains(
                "active"
            );

        const observer =
            new MutationObserver(() => {

                const isActive =
                    developersSection.classList.contains(
                        "active"
                    );

                /*
                   Only reset when entering
                   the Developers section.
                */

                if (isActive && !wasActive) {
                    resetCredits();
                }

                wasActive = isActive;
            });

        observer.observe(
            developersSection,
            {
                attributes: true,
                attributeFilter: ["class"]
            }
        );
    }

    /* =====================================================
       FIREWORKS
       ===================================================== */

    function createFirework(x, y) {

        if (!fireworks) return;

        const burst =
            document.createElement("div");

        burst.className =
            "developerFirework";

        burst.style.left =
            `${x}px`;

        burst.style.top =
            `${y}px`;

        const particleCount = 18;

        for (
            let i = 0;
            i < particleCount;
            i++
        ) {

            const particle =
                document.createElement("span");

            particle.className =
                "developerFireworkParticle";

            const angle =
                (Math.PI * 2 * i) /
                particleCount;

            const distance =
                45 +
                Math.random() * 65;

            particle.style.setProperty(
                "--fx",
                `${Math.cos(angle) * distance}px`
            );

            particle.style.setProperty(
                "--fy",
                `${Math.sin(angle) * distance}px`
            );

            particle.style.setProperty(
                "--delay",
                `${Math.random() * 0.08}s`
            );

            burst.appendChild(
                particle
            );
        }

        fireworks.appendChild(
            burst
        );

        setTimeout(() => {
            burst.remove();
        }, 1100);
    }

    /* =====================================================
       TAP / CLICK FIREWORKS
       ===================================================== */

    if (developersSection) {

        developersSection.addEventListener(
            "pointerdown",
            (event) => {

                if (
                    event.target.closest(
                        "#developersBackButton"
                    )
                ) {
                    return;
                }

                const rect =
                    developersSection.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                createFirework(
                    x,
                    y
                );
            }
        );
    }

    /* =====================================================
       INITIALIZE
       ===================================================== */

    buildCredits();

    createFinalMessage();

});