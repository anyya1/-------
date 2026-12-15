const grid = document.getElementById("grid");
const searchInput = document.getElementById("searchInput");
const priceMin = document.getElementById("priceMin");
const priceMax = document.getElementById("priceMax");
const category1 = document.getElementById("category1");
const category2 = document.getElementById("category2");
const category3 = document.getElementById("category3");


const products = [
    { id: 1, title: "пельмень 1", price: 67,  category: "Категория 1", image: "images/i.webp" },
    { id: 2, title: "пельмень 2", price: 120, category: "Категория 2", image: "images/i.webp" },
    { id: 3, title: "пельмень 3", price: 200, category: "Категория 3", image: "images/i.webp" },
    { id: 4, title: "пельмень 4", price: 90,  category: "Категория 1", image: "images/i.webp" },
    { id: 5, title: "пельмень 5", price: 150, category: "Категория 2", image: "images/i.webp" },
    { id: 6, title: "пельмень 6", price: 250, category: "Категория 3", image: "images/i.webp" },
    { id: 7, title: "пельмень 7", price: 70,  category: "Категория 1", image: "images/i.webp" },
    { id: 8, title: "пельмень 8", price: 180, category: "Категория 2", image: "images/i.webp" },
    { id: 9, title: "пельмень 9", price: 300, category: "Категория 3", image: "images/i.webp" },
    { id: 10, title: "пельмень 10", price: 110, category: "Категория 1", image: "images/i.webp" },
];

function render(productsToRender) {
    grid.innerHTML = "";

    if (productsToRender.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; color:#777; padding:40px;">Ничего не найдено</div>`;
        return;
    }

    productsToRender.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${item.image}" alt="Товар">
            <div class="info">
                <div class="desc">${item.title}</div>
                <div class="price">${item.price} р.</div>
            </div>
        `;
        grid.appendChild(card);
    });
}


function applyFilters() {
    const searchText = searchInput.value.toLowerCase();
    const min = parseFloat(priceMin.value) || 0;
    const max = parseFloat(priceMax.value) || Infinity;

    const selectedCategories = [];
    if (category1.checked) selectedCategories.push("Категория 1");
    if (category2.checked) selectedCategories.push("Категория 2");
    if (category3.checked) selectedCategories.push("Категория 3");

    const filtered = products.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchText);
        const matchesPrice = item.price >= min && item.price <= max;
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(item.category);

        return matchesSearch && matchesPrice && matchesCategory;
    });

    render(filtered);
}

searchInput.addEventListener("input", applyFilters);
priceMin.addEventListener("input", applyFilters);
priceMax.addEventListener("input", applyFilters);
category1.addEventListener("change", applyFilters);
category2.addEventListener("change", applyFilters);
category3.addEventListener("change", applyFilters);

applyFilters();