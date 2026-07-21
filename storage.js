// Загрузка товаров из localStorage
function loadProducts() {

    return JSON.parse(localStorage.getItem("products")) || [
        {
            article: "111",
            name: "Pepsi",
            row: "12",
            side: "Правая",
            floor: "2",
            cell: "15"
        },
        {
            article: "222",
            name: "Coca-Cola",
            row: "7",
            side: "Левая",
            floor: "1",
            cell: "4"
        }
    ];

}

// Сохранение товаров
function saveProducts(products) {

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );

}