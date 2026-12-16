function orderCoffee(name, price) {
    const phone = "77070360708";
    const message = `Сәлеметсіз бе! ${name} кофесіне тапсырыс бергім келеді. Бағасы: ${price} ₸`;
    const link = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
    window.location.href = link;
}

let cart = [];

function addToCart(name, price) {
    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    showCart();
}

function showCart() {
    let items = document.getElementById("cart-items");
    let total = 0;

    items.innerHTML = "";

    if (cart.length === 0) {
        items.innerHTML = "Себет әзірге бос";
    }

    cart.forEach((item, index) => {
        let sum = item.price * item.quantity;
        total += sum;

        items.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>

                <button onclick="changeQuantity(${index}, -1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <p>${sum} ₸</p>

                <button onclick="removeItem(${index})">❌</button>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    showCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    showCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Алдымен кофе таңдаңыз!");
        return;
    }

    let message = "Сәлеметсіз бе! Тапсырыс бергім келеді:\n";

    cart.forEach(item => {
        message += `${item.name} x ${item.quantity} — ${item.price * item.quantity} ₸\n`;
    });

    let total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    message += `Жалпы: ${total} ₸`;

    let phone = "77070360708";

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    );
} 
f