/* =========================================================
        TOOLS — AGE & TIME CALCULATOR
========================================================= */

const ageToolCard =
    document.getElementById("ageToolCard");

const ageCalculatorBackButton =
    document.getElementById("ageCalculatorBackButton");

const ageModeButtons =
    document.querySelectorAll(".ageModeButton");

const ageModeContents =
    document.querySelectorAll(".ageModeContent");

/* =========================================================
                    IMPORTANT DATES
========================================================= */

const HER_BIRTHDAY = new Date(
    2009,
    8,
    25
);

const MY_BIRTHDAY = new Date(
    2009,
    2,
    4
);

const RELATIONSHIP_START = new Date(
    2024,
    4,
    23
);

/* =========================================================
                CALENDAR DURATION
========================================================= */

function getCalendarDuration(start, end){

    let years =
        end.getFullYear() -
        start.getFullYear();

    let months =
        end.getMonth() -
        start.getMonth();

    let days =
        end.getDate() -
        start.getDate();

    if(days < 0){

        months--;

        const previousMonth =
            new Date(
                end.getFullYear(),
                end.getMonth(),
                0
            );

        days +=
            previousMonth.getDate();

    }

    if(months < 0){

        years--;

        months += 12;

    }

    return {
        years,
        months,
        days
    };

}

/* =========================================================
                ELAPSED TIME
========================================================= */

function getElapsedTime(start, end){

    const milliseconds =
        Math.max(
            0,
            end.getTime() -
            start.getTime()
        );

    const totalSeconds =
        Math.floor(
            milliseconds / 1000
        );

    const totalMinutes =
        Math.floor(
            totalSeconds / 60
        );

    const totalHours =
        Math.floor(
            totalMinutes / 60
        );

    const totalDays =
        Math.floor(
            totalHours / 24
        );

    return {

        totalSeconds,

        totalMinutes,

        totalHours,

        totalDays

    };

}

/* =========================================================
                    FORMAT NUMBERS
========================================================= */

function formatNumber(number){

    return number.toLocaleString(
        "en-US"
    );

}

/* =========================================================
                HER AGE
========================================================= */

function updateHerAge(now){

    const calendar =
        getCalendarDuration(
            HER_BIRTHDAY,
            now
        );

    const elapsed =
        getElapsedTime(
            HER_BIRTHDAY,
            now
        );

    document.getElementById(
        "herAgeMain"
    ).textContent =
        `${calendar.years} years, ` +
        `${calendar.months} months, ` +
        `${calendar.days} days`;

    document.getElementById(
        "herAgeExact"
    ).textContent =
        "Since 25 September 2009";

    document.getElementById(
        "herDays"
    ).textContent =
        formatNumber(
            elapsed.totalDays
        );

    document.getElementById(
        "herHours"
    ).textContent =
        formatNumber(
            elapsed.totalHours
        );

    document.getElementById(
        "herMinutes"
    ).textContent =
        formatNumber(
            elapsed.totalMinutes
        );

    document.getElementById(
        "herSeconds"
    ).textContent =
        formatNumber(
            elapsed.totalSeconds
        );

    const beforeUs =
        getCalendarDuration(
            HER_BIRTHDAY,
            RELATIONSHIP_START
        );

    const beforeUsElapsed =
        getElapsedTime(
            HER_BIRTHDAY,
            RELATIONSHIP_START
        );

    document.getElementById(
        "herBeforeUs"
    ).textContent =
        `${beforeUs.years} years, ` +
        `${beforeUs.months} months, ` +
        `${beforeUs.days} days`;

    document.getElementById(
        "herBeforeDays"
    ).textContent =
        formatNumber(
            beforeUsElapsed.totalDays
        );

    document.getElementById(
        "herBeforeHours"
    ).textContent =
        formatNumber(
            beforeUsElapsed.totalHours
        );

    document.getElementById(
        "herBeforeMinutes"
    ).textContent =
        formatNumber(
            beforeUsElapsed.totalMinutes
        );

}

/* =========================================================
                    MY AGE
========================================================= */

function updateMyAge(now){

    const calendar =
        getCalendarDuration(
            MY_BIRTHDAY,
            now
        );

    const elapsed =
        getElapsedTime(
            MY_BIRTHDAY,
            now
        );

    document.getElementById(
        "myAgeMain"
    ).textContent =
        `${calendar.years} years, ` +
        `${calendar.months} months, ` +
        `${calendar.days} days`;

    document.getElementById(
        "myAgeExact"
    ).textContent =
        "Since 4 March 2009";

    document.getElementById(
        "myDays"
    ).textContent =
        formatNumber(
            elapsed.totalDays
        );

    document.getElementById(
        "myHours"
    ).textContent =
        formatNumber(
            elapsed.totalHours
        );

    document.getElementById(
        "myMinutes"
    ).textContent =
        formatNumber(
            elapsed.totalMinutes
        );

    document.getElementById(
        "mySeconds"
    ).textContent =
        formatNumber(
            elapsed.totalSeconds
        );

    const beforeUs =
        getCalendarDuration(
            MY_BIRTHDAY,
            RELATIONSHIP_START
        );

    const beforeUsElapsed =
        getElapsedTime(
            MY_BIRTHDAY,
            RELATIONSHIP_START
        );

    document.getElementById(
        "myBeforeUs"
    ).textContent =
        `${beforeUs.years} years, ` +
        `${beforeUs.months} months, ` +
        `${beforeUs.days} days`;

    document.getElementById(
        "myBeforeDays"
    ).textContent =
        formatNumber(
            beforeUsElapsed.totalDays
        );

    document.getElementById(
        "myBeforeHours"
    ).textContent =
        formatNumber(
            beforeUsElapsed.totalHours
        );

    document.getElementById(
        "myBeforeMinutes"
    ).textContent =
        formatNumber(
            beforeUsElapsed.totalMinutes
        );

}

/* =========================================================
                    OUR TIME
========================================================= */

function updateOurTime(now){

    const calendar =
        getCalendarDuration(
            RELATIONSHIP_START,
            now
        );

    const elapsed =
        getElapsedTime(
            RELATIONSHIP_START,
            now
        );

    /* =========================
            CALENDAR AGE
    ========================= */

    const main =
        document.getElementById("ourTimeMain");

    if(main){

        main.textContent =
            `${calendar.years} years, ` +
            `${calendar.months} months, ` +
            `${calendar.days} days`;

    }

    const exact =
        document.getElementById("ourTimeExact");

    if(exact){

        exact.textContent =
            "Since 23 May 2024";

    }

    /* =========================
          TOTAL ELAPSED TIME
    ========================= */

    const days =
        document.getElementById("ourDays");

    const hours =
        document.getElementById("ourHours");

    const minutes =
        document.getElementById("ourMinutes");

    const seconds =
        document.getElementById("ourSeconds");

    if(days){

        days.textContent =
            formatNumber(
                elapsed.totalDays
            );

    }

    if(hours){

        hours.textContent =
            formatNumber(
                elapsed.totalHours
            );

    }

    if(minutes){

        minutes.textContent =
            formatNumber(
                elapsed.totalMinutes
            );

    }

    if(seconds){

        seconds.textContent =
            formatNumber(
                elapsed.totalSeconds
            );

    }

}

/* =========================================================
                UPDATE EVERYTHING
========================================================= */

function updateAgeCalculator(){

    const now =
        new Date();

    updateHerAge(now);

    updateMyAge(now);

    updateOurTime(now);

}

/* =========================================================
                    MODE SWITCHING
========================================================= */

ageModeButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const mode =
                button.dataset.mode;

            ageModeButtons.forEach(
                item => {

                    item.classList.remove(
                        "active"
                    );

                }
            );

            ageModeContents.forEach(
                content => {

                    content.classList.remove(
                        "active"
                    );

                }
            );

            button.classList.add(
                "active"
            );

            const content =
                document.getElementById(
                    mode === "her"
                        ? "herAgeContent"
                        : mode === "me"
                        ? "myAgeContent"
                        : "ourTimeContent"
                );

            content.classList.add(
                "active"
            );

        }
    );

});

/* =========================================================
                OPEN AGE CALCULATOR
========================================================= */

if(ageToolCard){

    ageToolCard.addEventListener(
        "click",
        () => {

            toolsSection.classList.remove(
                "active"
            );

            ageCalculatorSection.classList.add(
                "active"
            );

            updateAgeCalculator();

        }
    );

}

/* =========================================================
                BACK TO TOOLS
========================================================= */

if(ageCalculatorBackButton){

    ageCalculatorBackButton.addEventListener(
        "click",
        () => {

            ageCalculatorSection.classList.remove(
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

let ageCalculatorTimer = null;

function startAgeCalculatorTimer(){

    updateAgeCalculator();

    if(ageCalculatorTimer !== null){

        clearInterval(ageCalculatorTimer);

    }

    ageCalculatorTimer = setInterval(() => {

        updateAgeCalculator();

    }, 1000);

}

/* Start the live counter */

startAgeCalculatorTimer();

/* =========================================================
            REFRESH WHEN PAGE BECOMES VISIBLE
========================================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        if(!document.hidden){

            updateAgeCalculator();

        }

    }
);