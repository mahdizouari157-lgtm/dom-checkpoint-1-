
document.addEventListener("DOMContentLoaded", function () {

    // Select all products
    const products = document.querySelectorAll(".card");

    // Select total price
    const total = document.querySelector(".total");


    // Function to calculate total price
    function calculateTotal() {

        let totalPrice = 0;

        products.forEach(function (product) {

            const price = parseFloat(
                product.querySelector(".unit-price").textContent
            );

            const quantity = parseInt(
                product.querySelector(".quantity").textContent
            );

            totalPrice += price * quantity;

        });

        total.textContent = totalPrice + " $";
    }


    // Loop through all products
    products.forEach(function (product) {

        const plus = product.querySelector(".fa-plus-circle");
        const minus = product.querySelector(".fa-minus-circle");
        const quantity = product.querySelector(".quantity");
        const trash = product.querySelector(".fa-trash-alt");
        const heart = product.querySelector(".fa-heart");


        // Increase quantity
        plus.addEventListener("click", function () {

            quantity.textContent = parseInt(quantity.textContent) + 1;

            calculateTotal();

        });


        // Decrease quantity
        minus.addEventListener("click", function () {

            let currentQuantity = parseInt(quantity.textContent);

            if (currentQuantity > 0) {

                quantity.textContent = currentQuantity - 1;

            }

            calculateTotal();

        });


        // Delete product
        trash.addEventListener("click", function () {

            product.parentElement.remove();

            calculateTotal();

        });


        // Like product
        heart.addEventListener("click", function () {

            if (heart.style.color === "red") {

                heart.style.color = "black";

            } else {

                heart.style.color = "red";

            }

        });

    });


    // Initial total price
    calculateTotal();

});
