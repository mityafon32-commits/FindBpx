// Показывает сообщение
function showMessage(text, type) {

    const message = document.querySelector("#message");

    message.textContent = text;
    message.className = type;

    setTimeout(() => {
        message.className = "";
    }, 2500);

}

// Обычная карточка
function createProductCard(product) {

    return `
        <div class="card" data-article="${product.article}">

            <h2>📦 ${product.name}</h2>

            <p><strong>Артикул:</strong> ${product.article}</p>
            <p><strong>Ряд:</strong> ${product.row}</p>
            <p><strong>Сторона:</strong> ${product.side}</p>
            <p><strong>Этаж:</strong> ${product.floor}</p>
            <p><strong>Ячейка:</strong> ${product.cell}</p>

            <div class="card-buttons">

                <button class="edit-btn"
                    data-article="${product.article}">
                    ✏️ Редактировать
                </button>

                <button class="delete-btn"
                    data-article="${product.article}">
                    🗑️ Удалить
                </button>

            </div>

        </div>
    `;

}

// Карточка в режиме редактирования
function createEditCard(product) {

    return `
        <div class="card editing">

            <label>Артикул</label>
            <input id="editArticle" value="${product.article}">

            <label>Название</label>
            <input id="editName" value="${product.name}">

            <label>Ряд</label>
            <input id="editRow" value="${product.row}">

            <label>Сторона</label>

            <div>

               <div class="side-options">

    <label>
        <span>Левая</span>

        <input
            type="radio"d
            name="editSide"
            value="Левая"
            ${product.side === "Левая" ? "checked" : ""}>
    </label>

    <label>
        <span>Правая</span>

        <input
            type="radio"
            name="editSide"
            value="Правая"
            ${product.side === "Правая" ? "checked" : ""}>
    </label>

</div>ф

            <label>Этаж</label>
            <input id="editFloor" value="${product.floor}">

            <label>Ячейка</label>
            <input id="editCell" value="${product.cell}">

            <br><br>

            <button class="save-btn">
                💾 Сохранить
            </button>

            <button class="cancel-btn">
                ❌ Отмена
            </button>

        </div>
    `;

}

// Отрисовка списка товаров
function renderProducts(products) {

    const result = document.querySelector("#result");

    if (products.length === 0) {

        result.innerHTML = "<h2>📦 Товаров пока нет</h2>";
        return;

    }

    result.innerHTML = "";

    products.forEach(product => {

        if (editingArticle === product.article) {

            result.innerHTML += createEditCard(product);

        } else {

            result.innerHTML += createProductCard(product);

        }

    });

}