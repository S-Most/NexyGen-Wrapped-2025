const TOTAL_SLIDES = 5;
const TOTAL_BARS = 4;
const SLIDE_DURATION = 5000;
let currentSlideIndex = 1;
let autoAdvanceTimeout;
let progressInterval;

function init() {
    showSlide(1);
}

function showSlide(index) {
    clearTimeout(autoAdvanceTimeout);

    if (index < 1) index = 1;
    if (index > TOTAL_SLIDES) return;
    currentSlideIndex = index;

    for (let i = 1; i <= TOTAL_SLIDES; i++) {
        const slide = document.getElementById(`slide-${i}`);
        if (i === currentSlideIndex) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    }

    updateProgressBars(index);

    if (index < TOTAL_SLIDES) {
        startProgressBarAnimation(index);
        autoAdvanceTimeout = setTimeout(() => {
            nextSlide();
        }, SLIDE_DURATION);
    } else {
    }
}

function updateProgressBars(currentIndex) {
    for (let i = 1; i <= TOTAL_BARS; i++) {
        const bar = document.getElementById(`p${i}`);

        bar.classList.remove('active');
        bar.style.width = '';
        if (currentIndex === TOTAL_SLIDES) {
            bar.classList.add('completed');
            bar.classList.remove('reset');
        } else if (i < currentIndex) {
            bar.classList.add('completed');
            bar.classList.remove('reset');
        } else if (i === currentIndex) {
            bar.classList.remove('completed');
            bar.classList.remove('reset');
        } else {
            bar.classList.remove('completed');
            bar.classList.add('reset');
        }
    }
}

function startProgressBarAnimation(index) {
    if (index > TOTAL_BARS) return;
    const bar = document.getElementById(`p${index}`);
    void bar.offsetWidth;
    bar.classList.add('active');
}

function nextSlide() {
    if (currentSlideIndex < TOTAL_SLIDES) {
        showSlide(currentSlideIndex + 1);
    } else {
        console.log("Wrapped complete");
    }
}

function prevSlide() {
    if (currentSlideIndex > 1) {
        showSlide(currentSlideIndex - 1);
    } else {
        showSlide(1);
    }
}

function restart() {
    showSlide(1);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
});

init();
