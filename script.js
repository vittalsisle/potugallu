console.log("Welcome to Vittal's First Website! 🎉");

document.addEventListener('DOMContentLoaded', function () {
    console.log("Page loaded successfully!");

    const heading = document.querySelector('h1');
    if (heading) {
        heading.addEventListener('click', function () {
            alert('Welcome to my website! 👋');
        });
        heading.style.cursor = 'pointer';
    }
});