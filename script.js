const openBtn = document.getElementById("openBtn");
const letter = document.getElementById("letter");
const hero = document.querySelector(".hero");

openBtn.onclick = () => {
    hero.style.display = "none";
    letter.style.display = "block";
};

// ❤️ Falling Hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    document