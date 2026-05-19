document.addEventListener("DOMContentLoaded", () => {
    const primaryExpanderButton = document.getElementById("navigationExpanderAction");
    const navigationDrawerPanel = document.getElementById("primaryNavigationDrawer");
    const canvasViewportWrapper = document.getElementById("mainCanvasWrapper");

    const drawerActiveStateClass = "drawer-visibility-active";

    const evaluateDrawerResolution = () => {
        navigationDrawerPanel.classList.toggle(drawerActiveStateClass);
    };

    primaryExpanderButton.addEventListener("click", evaluateDrawerResolution);

    canvasViewportWrapper.addEventListener("click", (interactionEvent) => {
        if (
            navigationDrawerPanel.classList.contains(drawerActiveStateClass) && 
            !interactionEvent.target.closest("#navigationExpanderAction")
        ) {
            navigationDrawerPanel.classList.remove(drawerActiveStateClass);
        }
    });
});
