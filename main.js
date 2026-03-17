function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    // Use two variations: red heart and white heart
    const heartVariants = ["❤️", "🤍"];
    heart.innerHTML = heartVariants[Math.floor(Math.random() * heartVariants.length)];

    // Randomize color in case the emoji renders monochrome
    const colors = ["#ff2d55", "#ffffff"];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = (Math.random() * 100) + "vh";
    heart.style.animationDuration = (3 + Math.random() * 6) + "s";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.opacity = 0.6 + Math.random() * 0.4;
    heart.style.animationDelay = (Math.random() * 3) + "s";

    document.body.appendChild(heart);

    // Keep the element for at least the duration of its animation.
    setTimeout(() => {
        heart.remove();
    }, 11000);
}

setInterval(createHeart, 200);