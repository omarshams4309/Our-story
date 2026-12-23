/* =========================================================
   EVENTS
========================================================= */

(() => {

    const birthdayEventCard =
        document.getElementById("birthdayEventCard");

    const birthdayExperienceOverlay =
        document.getElementById("birthdayExperience");

    /* =========================================================
       OPEN BIRTHDAY EXPERIENCE
    ========================================================= */

    if (
        !birthdayEventCard ||
        !birthdayExperienceOverlay
    ) {
        console.warn(
            "Events: birthday card or birthday experience not found."
        );
        return;
    }

    birthdayEventCard.addEventListener(
        "click",
        () => {
            birthdayExperienceOverlay.classList.add("active");
        }
    );

})();