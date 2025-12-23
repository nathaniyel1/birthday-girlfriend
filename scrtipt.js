/* DATA FOTO + KATA */
const pages = [
    { foto: "img/foto1.jpg", teks: "Halaman pertama tentang kamu 💕" },
    { foto: "img/foto2.jpg", teks: "Senyummu adalah bahagiaku ✨" },
    { foto: "img/foto3.jpg", teks: "Kamu adalah rumah 🤍" },
    { foto: "img/foto4.jpg", teks: "Tak perlu alasan untuk mencinta 💖" },
    { foto: "img/foto5.jpg", teks: "Setiap momen bersamamu istimewa 🌷" },
    { foto: "img/foto6.jpg", teks: "Kamu membuat dunia lebih indah 💫" },
    { foto: "img/foto7.jpg", teks: "Aku ingin selalu di sampingmu 💕" },
    { foto: "img/foto8.jpg", teks: "Bahagia itu sederhana: kamu ✨" },
    { foto: "img/foto9.jpg", teks: "Cintaku tumbuh setiap hari 💖" },
    { foto: "img/foto10.jpg", teks: "Jika lelah, aku ada 🤍" },
    { foto: "img/foto11.jpg", teks: "Semoga langkah kita searah 🌸" },
    { foto: "img/foto12.jpg", teks: "Cerita ini takkan berakhir 💝" }
];

let index = 0;
const foto = document.getElementById("foto");
const teks = document.getElementById("teks");
const page = document.querySelector(".page");

/* RENDER */
function renderPage() {
    foto.src = pages[index].foto;
    teks.innerHTML = pages[index].teks;

    page.style.animation = "none";
    page.offsetHeight;
    page.style.animation = "flip 0.6s ease";
}

function nextPage() {
    index = (index + 1) % pages.length;
    renderPage();
}

function prevPage() {
    index = (index - 1 + pages.length) % pages.length;
    renderPage();
}

renderPage();

/* LOVE ANIMATION */
const loveBg = document.querySelector(".love-background");
const loveIcons = ["💖","💗","💕","💘","💓","💞","❤️"];

setInterval(() => {
    const love = document.createElement("div");
    love.className = "love";
    love.innerText = loveIcons[Math.floor(Math.random() * loveIcons.length)];
    love.style.left = Math.random() * 100 + "vw";
    love.style.fontSize = 16 + Math.random() * 18 + "px";
    love.style.animationDuration = 5 + Math.random() * 4 + "s";
    loveBg.appendChild(love);
    setTimeout(() => love.remove(), 9000);
}, 300);

/* AUTOPLAY MOBILE IOS & ANDROID */
const music = document.getElementById("bg-music");
const tap = document.getElementById("tapToPlay");

function startMusic() {
    music.volume = 0.5;
    music.play();
    tap.style.display = "none";
}

tap.addEventListener("click", startMusic);
tap.addEventListener("touchstart", startMusic);
