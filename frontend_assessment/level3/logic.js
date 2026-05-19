document.addEventListener("DOMContentLoaded", () => {
    
    const imageMatrixNode = document.getElementById("thumbnailMatrixInterface");
    const magnificationModal = document.getElementById("mediaFocusModal");
    const modalMediaTarget = document.getElementById("modalEnlargedMediaTarget");
    const modalClosureAction = document.getElementById("closeModalAction");

    const modalEngagementClass = "modal-visibility-engaged";

    imageMatrixNode.addEventListener("click", (interactionEvent) => {
        if (interactionEvent.target.classList.contains("grid-thumbnail-asset")) {
            const requestedSourceUrl = interactionEvent.target.getAttribute("src");
            modalMediaTarget.setAttribute("src", requestedSourceUrl);
            magnificationModal.classList.add(modalEngagementClass);
        }
    });

    modalClosureAction.addEventListener("click", () => {
        magnificationModal.classList.remove(modalEngagementClass);
    });

    magnificationModal.addEventListener("click", (backgroundInteractionEvent) => {
        if (backgroundInteractionEvent.target.classList.contains("modal-backdrop-blur")) {
            magnificationModal.classList.remove(modalEngagementClass);
        }
    });

    const carouselSlideCollection = document.querySelectorAll(".carousel-slide-asset");
    let primarySlideIndex = 0;
    const slideDurationThreshold = 4500;
    const activeSlideDescriptor = "active-slide-state";

    const executeSlideTransition = () => {
        carouselSlideCollection[primarySlideIndex].classList.remove(activeSlideDescriptor);
        primarySlideIndex = (primarySlideIndex + 1) % carouselSlideCollection.length;
        carouselSlideCollection[primarySlideIndex].classList.add(activeSlideDescriptor);
    };

    if (carouselSlideCollection.length > 0) {
        setInterval(executeSlideTransition, slideDurationThreshold);
    }
});
