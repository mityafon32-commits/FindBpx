// Поиск товара по артикулу
function findProductByArticle(products, article) {

    return products.find(product => product.article === article);

}

// Добавление товара
function addProduct(products, newProduct) {

    // Проверяем, нет ли такого артикула
    const exists = products.some(product => product.article === newProduct.article);

    if (exists) {
        return {
            success: false,
            message: "Товар с таким артикулом уже существует."
        };
    }

    products.push(newProduct);

    saveProducts(products);

    return {
        success: true,
        message: "Товар успешно добавлен."
    };

}

// Удаление товара
function deleteProduct(products, article) {

    const newProducts = products.filter(product => product.article !== article);

    saveProducts(newProducts);

    return newProducts;

}

// Обновление товара
function updateProduct(products, oldArticle, updatedProduct) {

    const index = products.findIndex(product => product.article === oldArticle);

    if (index === -1) {

        return {
            success: false,
            message: "Товар не найден."
        };

    }

    // Проверяем, если артикул изменили
    if (oldArticle !== updatedProduct.article) {

        const exists = products.some(product =>
            product.article === updatedProduct.article
        );

        if (exists) {

            return {
                success: false,
                message: "Такой артикул уже существует."
            };

        }

    }

    products[index] = updatedProduct;

    saveProducts(products);

    return {
        success: true,
        message: "Товар обновлён."
    };

}