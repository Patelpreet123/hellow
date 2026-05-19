document.addEventListener("DOMContentLoaded", () => {
    const currentSystemHour = new Date().getHours();
    const greetingOverlayNode = document.getElementById("timeBasedGreetingOverlay");
    const greetingMessageDisplay = document.getElementById("greetingMessageContent");
    const dismissalTrigger = document.getElementById("dismissGreetingOverlay");

    let localizedGreetingString = "Good Evening";
    if (currentSystemHour < 12) {
        localizedGreetingString = "Good Morning";
    } else if (currentSystemHour < 18) {
        localizedGreetingString = "Good Afternoon";
    }

    greetingMessageDisplay.textContent = localizedGreetingString;
    greetingOverlayNode.style.display = "flex";

    dismissalTrigger.addEventListener("click", () => {
        greetingOverlayNode.style.display = "none";
    });
});

const predefinedHueValues = ["#f7f9fa", "#e8f6f3", "#fef9e7", "#fdf2e9", "#ebf5fb"];
let activeHueIndex = 0;
const interfaceMutatorTrigger = document.getElementById("visualThemeMutator");

interfaceMutatorTrigger.addEventListener("click", () => {
    activeHueIndex = (activeHueIndex + 1) % predefinedHueValues.length;
    document.body.style.backgroundColor = predefinedHueValues[activeHueIndex];
});

const summationExecutionTrigger = document.getElementById("executeSummationRoutine");
const valueSourceOne = document.getElementById("primaryNumericValue");
const valueSourceTwo = document.getElementById("secondaryNumericValue");
const resultDisplayNode = document.getElementById("summationOutputDisplay");

summationExecutionTrigger.addEventListener("click", () => {
    const rawInputOne = valueSourceOne.value;
    const rawInputTwo = valueSourceTwo.value;

    const parsedEntityOne = parseFloat(rawInputOne);
    const parsedEntityTwo = parseFloat(rawInputTwo);

    if (!isNaN(parsedEntityOne) && !isNaN(parsedEntityTwo)) {
        const computedAggregation = parsedEntityOne + parsedEntityTwo;
        resultDisplayNode.textContent = `Result: ${computedAggregation}`;
    } else {
        resultDisplayNode.textContent = "Data Error";
        resultDisplayNode.style.color = "#e74c3c";
    }
});

const subscriptionFormEntity = document.getElementById("newsletterSubscriptionForm");
subscriptionFormEntity.addEventListener("submit", (event) => {
    event.preventDefault();
});
