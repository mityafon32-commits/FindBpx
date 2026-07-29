// Загружаем товары
let products = loadProducts();
let editingArticle = null;

// Элементы страницы
const articleInput = document.querySelector("#articleInput");
const nameInput = document.querySelector("#nameInput");
const rowInput = document.querySelector("#rowInput");
const floorInput = document.querySelector("#floorInput");
const cellInput = document.querySelector("#cellInput");

const searchInput = document.querySelector("#searchInput");

const addButton = document.querySelector("#addButton");
const searchButton = document.querySelector("#searchButton");
const showAllButton = document.querySelector("#showAllButton");

// Получить выбранную сторону
function getSelectedSide() {

    return document.querySelector('input[name="side"]:checked').value;

}

// Показать все товары
renderProducts(products);

// ----------------------------
// Добавление товара
// ----------------------------

addButton.addEventListener("click", () => {

    const article = articleInput.value.trim();
    const name = nameInput.value.trim();
    const row = rowInput.value;
    const floor = floorInput.value;
    const cell = cellInput.value.trim();
    const side = getSelectedSide();

    if (
        !article ||
        !name ||
        !row ||
        !floor ||
        !cell
    ) {

        showMessage("Заполните все поля!", "error");
        return;

    }

    const result = addProduct(products, {
        article,
        name,
        row,
        side,
        floor,
        cell
    });

    if (!result.success) {

        showMessage(result.message, "error");
        return;

    }

    products = loadProducts();

renderProducts(products);

articleInput.value = "";
nameInput.value = "";
rowInput.value = "";
floorInput.value = "";
cellInput.value = "";
nameInput.value = "";

document.querySelector('input[name="side"][value="Левая"]').checked = true;

showMessage(result.message, "success");

});

// ----------------------------
// Поиск
// ----------------------------

searchButton.addEventListener("click", () => {

    const article = searchInput.value.trim();

    if (!article) {

        renderProducts(products);
        return;

    }

    const product = findProductByArticle(products, article);

    if (!product) {

        document.querySelector("#result").innerHTML =
            "<h2>❌ Товар не найден</h2>";

        return;

    }

    renderProducts([product]);

});

// ----------------------------
// Показать все
// ----------------------------

showAllButton.addEventListener("click", () => {

    products = loadProducts();

    renderProducts(products);

    searchInput.value = "";

});

// ----------------------------
// Удаление
// ----------------------------

document.addEventListener("click", (event) => {

    if (!event.target.classList.contains("delete-btn")) return;

    const article = event.target.dataset.article;

    if (!confirm("Удалить товар?")) return;

    products = deleteProduct(products, article);

    renderProducts(products);

    showMessage("Товар удалён.", "success");

});

// ----------------------------
// Редактирование
// ----------------------------

document.addEventListener("click", (event) => {

    if (!event.target.classList.contains("edit-btn")) return;

    editingArticle = event.target.dataset.article;

    renderProducts(products);

});

//---------
//кнопка омена
//---------

document.addEventListener("click", (event) => {

    if (!event.target.classList.contains("cancel-btn")) return;

    editingArticle = null;

    renderProducts(products);

});

// ----------------------------
// Сохранение изменений
// ----------------------------

document.addEventListener("click", (event) => {

    if (!event.target.classList.contains("save-btn")) return;

    const article = document.querySelector("#editArticle").value.trim();
    const name = document.querySelector("#editName").value.trim();
    const row = document.querySelector("#editRow").value.trim();
    const floor = document.querySelector("#editFloor").value.trim();
    const cell = document.querySelector("#editCell").value.trim();

    const side = document.querySelector(
        'input[name="editSide"]:checked'
    ).value;

    if (!article || !name || !row || !floor || !cell) {

        showMessage("Заполните все поля!", "error");
        return;

    }

    const result = updateProduct(products, editingArticle, {

        article,
        name,
        row,
        side,
        floor,
        cell

    });

    if (!result.success) {

        showMessage(result.message, "error");
        return;

    }

    products = loadProducts();

    editingArticle = null;

    renderProducts(products);

    showMessage(result.message, "success");

});