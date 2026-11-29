// Mengambil elemen pop-up
const modal = document.getElementById("prestasiModal");

const closeBottom = document.getElementById("closeModalBottom");

// Mengambil semua card prestasi
const awards = document.querySelectorAll(
  ".award:not(.award--more)"
);

// Mengambil elemen informasi pop-up
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalAchievement = document.getElementById("modalAchievement");
const modalCompetition = document.getElementById("modalCompetition");
const modalYear = document.getElementById("modalYear");
const modalUnit = document.getElementById("modalUnit");

let previousCard = null;

// Fungsi membuka pop-up
function bukaModal(award) {
  previousCard = award;

  modalTitle.textContent = award.dataset.title;
  modalCategory.textContent = award.dataset.category;
  modalAchievement.textContent = award.dataset.achievement;
  modalCompetition.textContent = award.dataset.competition;
  modalYear.textContent = award.dataset.year;
  modalUnit.textContent = award.dataset.unit;

  modal.classList.add("show");
  document.body.style.overflow = "hidden";

}

// Mengaktifkan card prestasi
awards.forEach((award) => {

  award.addEventListener("click", () => {
    bukaModal(award);
  });

  // Bisa dibuka menggunakan keyboard
  award.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      bukaModal(award);
    }
  });

});

// Fungsi menutup pop-up
function tutupModal() {
  modal.classList.remove("show");
  document.body.style.overflow = "";

  if (previousCard) {
    previousCard.focus();
  }
}

// Tombol Tutup di bagian bawah
closeBottom.addEventListener("click", tutupModal);

// Menutup ketika klik area luar
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    tutupModal();
  }
});

// Menutup menggunakan tombol Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("show")) {
    tutupModal();
  }
});