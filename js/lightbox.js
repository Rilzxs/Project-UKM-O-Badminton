const foto = document.querySelectorAll(".foto-zoom");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox-close");

foto.forEach(function (gambar) {
    gambar.addEventListener("click", function () {
        lightbox.style.display = "flex";
        lightboxImg.src = this.src;
        document.body.style.overflow = "hidden";
    });
});

function tutupLightbox() {
    lightbox.style.display = "none";
    lightboxImg.src = "";
    document.body.style.overflow = "auto";
}

closeBtn.addEventListener("click", tutupLightbox);

lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
        tutupLightbox();
    }
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        tutupLightbox();
    }
});
