(() => {
    const SITE_PIN = "250409";

    const pinGate = document.getElementById("pinGate");
    const input = document.getElementById("sitePinInput");
    const button = document.getElementById("sitePinButton");
    const error = document.getElementById("pinGateError");

    if (!pinGate || !input || !button || !error) {
        console.error("PIN gate elements were not found.");
        return;
    }

    function verifyPin() {
        const enteredPin = input.value.trim();

        if (enteredPin === SITE_PIN) {
            error.textContent = "";

            pinGate.classList.add("unlocked");

            setTimeout(() => {
                pinGate.remove();
            }, 900);

            return;
        }

        error.textContent = "That isn't the right code.";

        pinGate.classList.remove("shake");

        void pinGate.offsetWidth;

        pinGate.classList.add("shake");

        input.select();
    }

    button.addEventListener("click", verifyPin);

    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            verifyPin();
        }
    });

    window.addEventListener("load", () => {
        input.focus();
    });
})();