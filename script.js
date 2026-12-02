// Portfolio Welcome Message
console.log("Welcome to Esraa Hekal Portfolio!");

// Smooth navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        console.log("Navigation:", this.textContent);
    });
});