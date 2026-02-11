// قائمة المنتجات (مخزنة مؤقتًا في localStorage)
let products = JSON.parse(localStorage.getItem('products')) || [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// عرض المنتجات
function displayProducts() {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';
    products.forEach((product, index) => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <div>
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p>السعر: ${product.price} جنيه</p>
            </div>
            <button onclick="addToCart(${index})">إضافة إلى السلة</button>
        `;
        productList.appendChild(productDiv);
    });
}

// إضافة منتج جديد
document.getElementById('product-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('product-name').value;
    const price = document.getElementById('product-price').value;
    const description = document.getElementById('product-description').value;
    
    products.push({ name, price: parseFloat(price), description });
    localStorage.setItem('products', JSON.stringify(products));
    displayProducts();
    this.reset();
});

// إضافة إلى السلة
function addToCart(index) {
    const product = products[index];
    const existing = cart.find(item => item.name === product.name);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

// عرض السلة
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <span>${item.name} (x${item.quantity}) - ${item.price * item.quantity} جنيه</span>
            <button onclick="removeFromCart(${index})">حذف</button>
        `;
        cartItems.appendChild(itemDiv);
    });
    document.getElementById('total').textContent = total;
}

// حذف من السلة
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

// إتمام الطلب (بسيط، يمكن توسيعه)
document.getElementById('checkout').addEventListener('click', function() {
    if (cart.length === 0) {
        alert('السلة فارغة!');
    } else {
        alert('تم إرسال الطلب! (هذا مثال بسيط، يمكن إضافة دفع حقيقي)');
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
    }
});

// تحميل البيانات عند التحميل
displayProducts();
displayCart();