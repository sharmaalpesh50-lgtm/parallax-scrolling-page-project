document.addEventListener("DOMContentLoaded", () => {

    const bgLayer = document.querySelector(".parallax-bg");
    const heroText = document.querySelector(".hero-content");
    const fgLayer = document.querySelector(".parallax-fg");
    const splitImg = document.querySelector(".split-img");
    const splitSection = document.querySelector(".split-parallax");

    let lastScrollY = 0;

    function updateParallax() {
        const scrollY = window.scrollY;

        if (scrollY === lastScrollY) {
            requestAnimationFrame(updateParallax);
            return;
        }
        lastScrollY = scrollY;

        if (scrollY <= window.innerHeight) {
            bgLayer.style.transform = `translateY(${scrollY * 0.3}px)`;
            heroText.style.transform = `translateY(${scrollY * 0.4}px)`;
            heroText.style.opacity = 1 - scrollY / 600;
            fgLayer.style.transform = `translateY(-${scrollY * 0.15}px)`;
        }

        const sectionTop = splitSection.getBoundingClientRect().top + scrollY;
        const screenBottom = scrollY + window.innerHeight;

        if (screenBottom > sectionTop) {
            const diff = screenBottom - sectionTop;
            splitImg.style.transform = `translateY(${diff * 0.08}px)`;
        }

        requestAnimationFrame(updateParallax);
    }

    requestAnimationFrame(updateParallax);
});