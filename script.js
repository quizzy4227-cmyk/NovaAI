const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", function () {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});
const preloader = document.getElementById("preloader");

window.addEventListener("load", function () {

    setTimeout(function () {
        preloader.classList.add("hide");
    }, 700);

});
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeButton.textContent = "☀️";

        localStorage.setItem("theme", "light");

    } else {

        themeButton.textContent = "🌙";

        localStorage.setItem("theme", "dark");

    }

});
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach(function (element) {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 120) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();
const counters = document.querySelectorAll(".counter");

function startCounter(counter) {
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || "";
    const duration = 1500;
    const startTime = performance.now();

    function updateCounter(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const currentValue = Math.floor(progress * target);

        counter.textContent =
            currentValue.toLocaleString("en-US") + suffix;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);
}

const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            startCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

counters.forEach(function (counter) {
    counterObserver.observe(counter);
});
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    themeButton.textContent = "☀️";

} else {

    themeButton.textContent = "🌙";

}
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        const selectedFaqItem = question.parentElement;
        const selectedIcon = question.querySelector("span");
        const wasAlreadyOpen = selectedFaqItem.classList.contains("active");

        faqQuestions.forEach(function (otherQuestion) {
            otherQuestion.parentElement.classList.remove("active");
            otherQuestion.querySelector("span").textContent = "+";
        });

        if (!wasAlreadyOpen) {
            selectedFaqItem.classList.add("active");
            selectedIcon.textContent = "−";
        }
    });
});
