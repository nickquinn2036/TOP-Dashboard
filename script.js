document.getElementById("year").textContent = new Date().getFullYear();

const favButtons = document.querySelectorAll('.card-actions button[aria-label="Favorite"] svg')

favButtons.forEach((star) =>{
    star.addEventListener("click", () => {
        const isFavorited = star.getAttribute("fill") === "#f0b429";
        star.setAttribute("fill", isFavorited ? "none" : "#f0b429");
        star.setAttribute("stroke", isFavorited ? "currentColor" : "#f0b429");
    })
})

const searchInput = document.querySelector('.search-bar input');
const cards = document.querySelectorAll('.projects-grid .card');

searchInput.addEventListener("input", (e) =>{
    const query = e.target.value.toLowerCase();
    cards.forEach((card) =>{
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? "flex" : "none";
    });
});

const yearEl = document.getElementById("year");

if (yearEl) yearEl.textContent = newDate().getFullYear();