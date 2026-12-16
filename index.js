const grid = document.getElementById("grid");
const searchInput = document.getElementById("searchInput");
const priceMin = document.getElementById("priceMin");
const priceMax = document.getElementById("priceMax");
const category1 = document.getElementById("category1");
const category2 = document.getElementById("category2");
const category3 = document.getElementById("category3");


const products = [
    { id: 1, title: "Полицейский участок", price: 7499,  category: "LEGO City", image:"images/Полицейский участок.webp" },
    { id: 2, title: "Формула 1 Питстоп Ferrari Car", price: 3617, category: "LEGO City", image:"images/питстоп.webp"},
    { id: 3, title: "Аэропорт и самолет", price: 10294 , category: "LEGO City", image: "images/аэропорт.webp" },
    { id: 4, title: "Koenigsegg Jesko Absolut Grey", price: 6099,  category: "LEGO Technic", image: "images/Koenigsegg Jesko Absolut Grey.webp" },
    { id: 5, title: "Toyota Supra MK4", price: 6999, category: "LEGO Technic", image: "images/Toyota Supra MK4.webp" },
    { id: 6, title: "BMW M4 GT3 EVO", price: 7499, category: "LEGO Technic", image: "images/BMW M4 GT3 EVO.webp" },
    { id: 7, title: "Ferrari FXX K", price: 7999,  category: "LEGO Technic", image: "images/Ferrari FXX K.webp" },
    { id: 8, title: "Звездные войны", price: 10999, category: "LEGO Star Wars", image: "images/Звездные войны.webp" },
    { id: 9, title: "Темный сокол", price: 19519, category: "LEGO Star Wars", image: "images/Темный сокол.webp" },
    { id: 10, title: "Джедайский перехватчик Асоки", price: 4999, category: "LEGO Star Wars", image: "images/Джедайский перехватчик Асоки.webp" },
];

function render(productsToRender) {
    grid.innerHTML = "";

    if (productsToRender.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#777;padding:40px;">Ничего не найдено</div>`;
        return;
    }

    productsToRender.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${item.image}" alt="Товар" onerror="this.src='https://placehold.co/300x200?text=Нет+фото'">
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
    if (category1.checked) selectedCategories.push("LEGO City");
    if (category2.checked) selectedCategories.push("LEGO Technic");
    if (category3.checked) selectedCategories.push("LEGO Star Wars");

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


const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const modalOverlay = document.getElementById("modalOverlay");
const addProduct = document.getElementById("addProduct");

openModal.addEventListener("click", () => modalOverlay.classList.add("active"));
closeModal.addEventListener("click", () => modalOverlay.classList.remove("active"));
modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove("active");
});

addProduct.addEventListener("click", () => {
    const title = document.getElementById("newTitle").value.trim();
    const category = document.getElementById("newCategory").value;
    const image = document.getElementById("newImage").value.trim();
    const price = parseFloat(document.getElementById("newPrice").value);

    if (!title || !image || !price) {
        alert("Заполните все поля: название, ссылку на картинку и цену.");
        return;
    }

    products.push({
        id: Date.now(),
        title,
        price,
        category,
        image
    });

    document.getElementById("newTitle").value = "";
    document.getElementById("newImage").value = "";
    document.getElementById("newPrice").value = "";

    modalOverlay.classList.remove("active");
    applyFilters();
});


applyFilters();