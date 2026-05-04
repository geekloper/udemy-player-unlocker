const unlockUdemyPlayer = () => {
    const video = document.querySelector("video");
    if (!video) return;

    video.controls = true;
    video.style.zIndex = "9999";
    video.style.position = "relative";
    video.style.pointerEvents = "auto";

    const forwardBtn = document.querySelector(
        '[data-purpose="forward-skip-button"]',
    );
    if (forwardBtn) {
        forwardBtn.disabled = false;
        forwardBtn.style.pointerEvents = "auto";
        forwardBtn.style.opacity = "1";
        [...forwardBtn.classList].forEach((c) => {
            if (c.toLowerCase().includes("disabled"))
                forwardBtn.classList.remove(c);
        });
    }

    const progressBar = document.querySelector(
        '[data-purpose="video-progress-bar"]',
    );
    if (progressBar) {
        progressBar.style.pointerEvents = "auto";
        progressBar.style.cursor = "pointer";
        progressBar.removeAttribute("aria-disabled");
    }
};

document.addEventListener(
    "keydown",
    (e) => {
        const video = document.querySelector("video");
        if (!video) return;

        if ([" ", "ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
        }

        switch (e.key) {
            case " ":
                if (video.paused) {
                    video.play();
                } else {
                    video.pause();
                }
                break;

            case "ArrowRight":
                video.currentTime += 5;
                break;

            case "ArrowLeft":
                video.currentTime -= 5;
                break;
        }
    },
    true,
);

setInterval(unlockUdemyPlayer, 2000);
