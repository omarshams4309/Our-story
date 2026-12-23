/* =========================================================
                COUNTDOWN SECTION
========================================================= */

/* =========================
        ELEMENTS
========================= */

const countdownToolCard =
    document.getElementById("countdownToolCard");

const countdownBackButton =
    document.getElementById("countdownBackButton");

const countdownEventButtons =
    document.querySelectorAll(".countdownEvent");

const countdownMainIcon =
    document.getElementById("countdownMainIcon");

const countdownMainTitle =
    document.getElementById("countdownMainTitle");

const countdownMainDate =
    document.getElementById("countdownMainDate");

const countdownDays =
    document.getElementById("countdownDays");

const countdownHours =
    document.getElementById("countdownHours");

const countdownMinutes =
    document.getElementById("countdownMinutes");

const countdownSeconds =
    document.getElementById("countdownSeconds");

/* =========================
        IMPORTANT DATES
========================= */

const COUNTDOWN_EVENTS = {

    anniversary: {

        title: "Our Anniversary",

        icon: "❤️",

        month: 4,

        day: 23,

        dateText: "23 May"

    },

    herBirthday: {

        title: "My Birthday",

        icon: "🎂",

        month: 8,

        day: 25,

        dateText: "25 September"

    },

    myBirthday: {

        title: "His Birthday",

        icon: "🎂",

        month: 2,

        day: 4,

        dateText: "4 March"

    }

};

/* =========================================================
        GET NEXT OCCURRENCE
========================================================= */

function getNextOccurrence(event){

    const now =
        new Date();

    let target =
        new Date(
            now.getFullYear(),
            event.month,
            event.day,
            0,
            0,
            0,
            0
        );

    /*
        If this year's event has already happened,
        move it to next year.
    */

    if(target <= now){

        target =
            new Date(
                now.getFullYear() + 1,
                event.month,
                event.day,
                0,
                0,
                0,
                0
            );

    }

    return target;

}

/* =========================================================
        FIND NEXT SPECIAL DAY
========================================================= */

function getNextSpecialDay(){

    const now = new Date();

    let nextEvent = null;
    let nextTarget = null;

    Object.entries(COUNTDOWN_EVENTS).forEach(
        ([key, event]) => {

            const target =
                getNextOccurrence(event);

            if(
                nextTarget === null ||
                target < nextTarget
            ){

                nextTarget = target;
                nextEvent = key;

            }

        }
    );

    return nextEvent;

}

let selectedCountdown =
    getNextSpecialDay();

/* =========================================================
        FORMAT NUMBER
========================================================= */

function formatCountdownNumber(number){

    return String(number)
        .padStart(2, "0");

}

/* =========================================================
        UPDATE COUNTDOWN
========================================================= */

function updateCountdown(){

        countdownEventButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.event === selectedCountdown
        );

    });

    const event =
        COUNTDOWN_EVENTS[
            selectedCountdown
        ];

    if(!event){

        return;

    }

    const now =
        new Date();

    const target =
        getNextOccurrence(event);

    let difference =
        target.getTime() -
        now.getTime();

    if(difference < 0){

        difference = 0;

    }

    const totalSeconds =
        Math.floor(
            difference / 1000
        );

    const days =
        Math.floor(
            totalSeconds / 86400
        );

    const hours =
        Math.floor(
            (totalSeconds % 86400) / 3600
        );

    const minutes =
        Math.floor(
            (totalSeconds % 3600) / 60
        );

    const seconds =
        totalSeconds % 60;

    /* =========================
            UPDATE DISPLAY
    ========================== */

    countdownDays.textContent =
        days.toLocaleString("en-US");

    countdownHours.textContent =
        formatCountdownNumber(hours);

    countdownMinutes.textContent =
        formatCountdownNumber(minutes);

    countdownSeconds.textContent =
        formatCountdownNumber(seconds);

    countdownMainIcon.textContent =
        event.icon;

    countdownMainTitle.textContent =
        event.title;

    countdownMainDate.textContent =
        event.dateText;

}

/* =========================================================
        SELECT EVENT
========================================================= */

countdownEventButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                countdownEventButtons.forEach(
                    item => {

                        item.classList.remove(
                            "active"
                        );

                    }
                );

                button.classList.add(
                    "active"
                );

                selectedCountdown =
                    button.dataset.event;

                updateCountdown();

            }
        );

    }
);

/* =========================================================
        OPEN COUNTDOWN
========================================================= */

if(countdownToolCard){

    countdownToolCard.addEventListener(
        "click",
        () => {

            toolsSection.classList.remove(
                "active"
            );

            countdownSection.classList.add(
                "active"
            );

            updateCountdown();

        }
    );

}

/* =========================================================
        BACK TO TOOLS
========================================================= */

if(countdownBackButton){

    countdownBackButton.addEventListener(
        "click",
        () => {

            countdownSection.classList.remove(
                "active"
            );

            toolsSection.classList.add(
                "active"
            );

        }
    );

}

/* =========================================================
        LIVE UPDATE
========================================================= */

updateCountdown();

setInterval(
    updateCountdown,
    1000
);