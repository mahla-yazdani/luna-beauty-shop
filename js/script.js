// ================================
// گرفتن عناصر موردنیاز از HTML
// ================================

const welcomeButton = document.querySelector("#welcomeButton");
const productsSection = document.querySelector("#products");

const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartButton = document.querySelector("#cartButton");
const cartCount = document.querySelector("#cartCount");
const checkoutButton =
    document.querySelector("#checkoutButton");

const checkoutModal =
    document.querySelector("#checkoutModal");

const closeCheckoutButton =
    document.querySelector("#closeCheckout");

const checkoutForm =
    document.querySelector("#checkoutForm");

const checkoutTotal =
    document.querySelector("#checkoutTotal");
    
const checkoutSubtotal =
    document.querySelector("#checkoutSubtotal");

const shippingCostElement =
    document.querySelector("#shippingCost");

const shippingMethod =
    document.querySelector("#shippingMethod");
    const customerName =
    document.querySelector("#customerName");

const customerPhone =
    document.querySelector("#customerPhone");

const customerCity =
    document.querySelector("#customerCity");

const postalCode =
    document.querySelector("#postalCode");

const customerAddress =
    document.querySelector("#customerAddress");

const customerNameError =
    document.querySelector("#customerNameError");

const customerPhoneError =
    document.querySelector("#customerPhoneError");

const customerCityError =
    document.querySelector("#customerCityError");

const postalCodeError =
    document.querySelector("#postalCodeError");

const customerAddressError =
    document.querySelector("#customerAddressError");
    const paymentMethod =
    document.querySelector("#paymentMethod");

const paymentModal =
    document.querySelector("#paymentModal");

const closePaymentButton =
    document.querySelector("#closePayment");

const paymentForm =
    document.querySelector("#paymentForm");

const paymentAmount =
    document.querySelector("#paymentAmount");

const paymentSubmitButton =
    document.querySelector("#paymentSubmitButton");

const cardNumber =
    document.querySelector("#cardNumber");

const cardCvv2 =
    document.querySelector("#cardCvv2");

const cardExpiryMonth =
    document.querySelector("#cardExpiryMonth");

const cardExpiryYear =
    document.querySelector("#cardExpiryYear");

const cardPassword =
    document.querySelector("#cardPassword");

const cardNumberError =
    document.querySelector("#cardNumberError");

const cardCvv2Error =
    document.querySelector("#cardCvv2Error");

const cardExpiryError =
    document.querySelector("#cardExpiryError");

const cardPasswordError =
    document.querySelector("#cardPasswordError");

const receiptModal =
    document.querySelector("#receiptModal");

const closeReceiptButton =
    document.querySelector("#closeReceipt");

const receiptTitle =
    document.querySelector("#receiptTitle");

const receiptDescription =
    document.querySelector("#receiptDescription");

const receiptOrderNumber =
    document.querySelector("#receiptOrderNumber");

const receiptTrackingCode =
    document.querySelector("#receiptTrackingCode");

const receiptReferenceNumber =
    document.querySelector("#receiptReferenceNumber");

const receiptSubtotal =
    document.querySelector("#receiptSubtotal");

const receiptShipping =
    document.querySelector("#receiptShipping");

const receiptFinalTotal =
    document.querySelector("#receiptFinalTotal");

const receiptPaymentMethod =
    document.querySelector("#receiptPaymentMethod");

const receiptDate =
    document.querySelector("#receiptDate");
const cartModal = document.querySelector("#cartModal");
const closeCartButton = document.querySelector("#closeCart");
const clearCartButton =
    document.querySelector("#clearCartButton");
const cartItemsContainer = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const productSearch =
    document.querySelector("#productSearch");

const filterButtons =
    document.querySelectorAll(".filter-button");

const productCards =
    document.querySelectorAll(".product-card");

const productsGrid =
    document.querySelector(".products-grid");

const toast = document.querySelector("#toast");

const contactForm = document.querySelector("#contactForm");

const menuToggle = document.querySelector("#menuToggle");
const navbar = document.querySelector("#navbar");
const navLinks = document.querySelectorAll(".navbar a");


// ================================
// رفتن به بخش محصولات
// ================================

welcomeButton.addEventListener("click", function () {
    productsSection.scrollIntoView({
        behavior: "smooth"
    });
});


// ================================
// اطلاعات سبد خرید
// ================================

let shoppingCart =
    JSON.parse(localStorage.getItem("shoppingCart")) || [];

let selectedShippingCost = 0;
let pendingOrder = null;
// ================================
// تبدیل قیمت به اعداد فارسی
// ================================

function formatPrice(price) {
    return Number(price).toLocaleString("fa-IR") + " تومان";
}


// ================================
// نمایش پیام کوتاه
// ================================

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);
}
// ================================
// نمایش خطای فیلدهای فرم
// ================================

function showFieldError(input, errorElement, message) {
    input.classList.add("input-error");

    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearFieldError(input, errorElement) {
    input.classList.remove("input-error");

    if (errorElement) {
        errorElement.textContent = "";
    }
}

// ================================
// به‌روزرسانی سبد خرید
// ================================

function updateCart() {
    cartItemsContainer.innerHTML = "";

    if (shoppingCart.length === 0) {
        cartItemsContainer.innerHTML = `
            <p class="empty-cart-message">
                سبد خرید شما خالی است.
            </p>
        `;
    } else {
        shoppingCart.forEach(function (product, index) {
            const cartItem = document.createElement("div");

            cartItem.classList.add("cart-item");

            cartItem.innerHTML = `
    <div class="cart-item-info">
        <h3>${product.name}</h3>
        <p>${formatPrice(product.price)}</p>

        <div class="quantity-controls">
            <button
                type="button"
                class="quantity-button decrease"
                data-index="${index}"
            >
                −
            </button>

            <span class="quantity-number">
                ${product.quantity || 1}
            </span>

            <button
                type="button"
                class="quantity-button increase"
                data-index="${index}"
            >
                +
            </button>
        </div>
    </div>

    <button
        type="button"
        class="remove-item"
        data-index="${index}"
    >
        حذف
    </button>
`;

            cartItemsContainer.appendChild(cartItem);
        });
    }

    const totalQuantity = shoppingCart.reduce(
    function (total, product) {
        return total + (product.quantity || 1);
    },
    0
);

cartCount.textContent =
    totalQuantity.toLocaleString("fa-IR");
    const totalPrice = shoppingCart.reduce(
        function (total, product) {
            return (
    total +
    Number(product.price) * (product.quantity || 1)
);
        },
        0
    );

   const finalTotal =
    totalPrice + selectedShippingCost;

cartTotal.textContent =
    formatPrice(totalPrice);

checkoutSubtotal.textContent =
    formatPrice(totalPrice);

shippingCostElement.textContent =
    formatPrice(selectedShippingCost);

checkoutTotal.textContent =
    formatPrice(finalTotal);
    const cartIsEmpty = shoppingCart.length === 0;

clearCartButton.disabled = cartIsEmpty;
checkoutButton.disabled = cartIsEmpty;

    localStorage.setItem(
        "shoppingCart",
        JSON.stringify(shoppingCart)
    );
}
// ================================
// تغییر تعداد محصولات سبد خرید
// ================================

cartItemsContainer.addEventListener("click", function (event) {
    const increaseButton =
        event.target.closest(".increase");

    const decreaseButton =
        event.target.closest(".decrease");

    if (increaseButton) {
        const productIndex =
            Number(increaseButton.dataset.index);

        shoppingCart[productIndex].quantity =
            (shoppingCart[productIndex].quantity || 1) + 1;

        updateCart();
    }

   if (decreaseButton) {
    const productIndex =
        Number(decreaseButton.dataset.index);

    const currentQuantity =
        shoppingCart[productIndex].quantity || 1;

    if (currentQuantity > 1) {
        shoppingCart[productIndex].quantity =
            currentQuantity - 1;
    } else {
        const removedProduct =
            shoppingCart[productIndex];

        shoppingCart.splice(productIndex, 1);

        showToast(
            removedProduct.name + " از سبد خرید حذف شد."
        );
    }

    updateCart();
}
});

// ================================
// افزودن محصولات به سبد خرید
// ================================

addToCartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const productName = button.dataset.name;
        const productPrice = button.dataset.price;

        
           const existingProduct =
    shoppingCart.find(function (product) {
        return product.name === productName;
    });

if (existingProduct) {
    existingProduct.quantity =
        (existingProduct.quantity || 1) + 1;
} else {
    shoppingCart.push({
        name: productName,
        price: productPrice,
        quantity: 1
    });
}

        updateCart();

        showToast(
            productName + " به سبد خرید اضافه شد."
        );
    });
});


// ================================
// بازکردن پنجره سبد خرید
// ================================

cartButton.addEventListener("click", function () {
    cartModal.classList.add("show");

    document.body.style.overflow = "hidden";
});


// ================================
// بستن پنجره سبد خرید
// ================================

function closeCartModal() {
    cartModal.classList.remove("show");

    document.body.style.overflow = "";
}

closeCartButton.addEventListener("click", function () {
    closeCartModal();
});


// بستن پنجره با کلیک روی فضای تیره
cartModal.addEventListener("click", function (event) {
    if (event.target === cartModal) {
        closeCartModal();
    }
});


// بستن پنجره با کلید Escape
document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        cartModal.classList.contains("show")
    ) {
        closeCartModal();
    }
});


// ================================
// حذف محصول از سبد خرید
// ================================

cartItemsContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("remove-item")) {
        const productIndex =
            Number(event.target.dataset.index);

        const removedProduct =
            shoppingCart[productIndex];

        shoppingCart.splice(productIndex, 1);

        updateCart();

        showToast(
            removedProduct.name + " از سبد خرید حذف شد."
        );
    }
});
// ================================
// بازکردن فرم ثبت سفارش
// ================================
// ================================
// خالی‌کردن کل سبد خرید
// ================================

clearCartButton.addEventListener("click", function () {
    if (shoppingCart.length === 0) {
        showToast("سبد خرید شما خالی است.");
        return;
    }

    const userConfirmed = confirm(
        "آیا از خالی‌کردن کل سبد خرید مطمئن هستید؟"
    );

    if (!userConfirmed) {
        return;
    }

    shoppingCart = [];

    updateCart();

    showToast("تمام محصولات از سبد خرید حذف شدند.");
});
checkoutButton.addEventListener("click", function () {
    if (shoppingCart.length === 0) {
        showToast("سبد خرید شما خالی است.");
        return;
    }

    cartModal.classList.remove("show");
    checkoutModal.classList.add("show");

    document.body.style.overflow = "hidden";
});
function closeCheckoutModal() {
    checkoutModal.classList.remove("show");
    document.body.style.overflow = "";
}

closeCheckoutButton.addEventListener("click", function () {
    closeCheckoutModal();
});

checkoutModal.addEventListener("click", function (event) {
    if (event.target === checkoutModal) {
        closeCheckoutModal();
    }
});
// ================================
// محاسبه هزینه ارسال
// ================================


shippingMethod.addEventListener("change", function () {
    if (shippingMethod.value === "post") {
        selectedShippingCost = 70000;
    } else if (shippingMethod.value === "courier") {
        selectedShippingCost = 120000;
    } else {
        selectedShippingCost = 0;
    }

    updateCart();
});
// ================================
// درگاه پرداخت و فیش سفارش
// ================================

function generateCode(prefix, digits) {
    const minimum = Math.pow(10, digits - 1);
    const maximum = Math.pow(10, digits) - 1;

    return (
        prefix +
        Math.floor(
            minimum +
            Math.random() * (maximum - minimum)
        )
    );
}

function getCartSubtotal() {
    return shoppingCart.reduce(
        function (total, product) {
            return (
                total +
                Number(product.price) *
                (product.quantity || 1)
            );
        },
        0
    );
}

function openPaymentModal() {
    checkoutModal.classList.remove("show");
    paymentModal.classList.add("show");

    paymentAmount.textContent =
        formatPrice(pendingOrder.finalTotal);

    document.body.style.overflow = "hidden";
}

function closePaymentModal() {
    paymentModal.classList.remove("show");
    document.body.style.overflow = "";
}

function openReceiptModal(order) {
    receiptOrderNumber.textContent =
        order.orderNumber;

    receiptTrackingCode.textContent =
        order.trackingCode;

    receiptReferenceNumber.textContent =
        order.referenceNumber;

    receiptSubtotal.textContent =
        formatPrice(order.subtotal);

    receiptShipping.textContent =
        formatPrice(order.shippingCost);

    receiptFinalTotal.textContent =
        formatPrice(order.finalTotal);

    receiptPaymentMethod.textContent =
        order.paymentLabel;

    receiptDate.textContent =
        order.date;

    receiptModal.classList.add("show");

    document.body.style.overflow = "hidden";
}

async function saveOrder(order) {
    const response = await fetch(
        "http://localhost:5000/api/orders",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customer: order.customer,
                items: order.items,
                subtotal: order.subtotal,
                shippingCost: order.shippingCost,
                finalTotal: order.finalTotal,
                shippingMethod: order.shippingMethod,
                paymentMethod: order.paymentMethod,
                paymentStatus:
                    order.paymentStatus || "pending",
                orderStatus: "processing"
            })
        }
    );

    if (!response.ok) {
        throw new Error(
            "Order could not be saved to the server"
        );
    }

    return await response.json();
}

async function completeOrder(order) {
    try {
        await saveOrder(order);

        shoppingCart = [];
        selectedShippingCost = 0;

        updateCart();

        checkoutForm.reset();
        paymentForm.reset();

        shippingCostElement.textContent =
            formatPrice(0);

        openReceiptModal(order);
    } catch (error) {
        console.error(error);

        showToast(
            "ثبت سفارش در سرور با خطا مواجه شد."
        );
    }
}
// ================================
// ثبت نهایی سفارش
// ================================
// ================================
// اعتبارسنجی اطلاعات سفارش
// ================================

function validateCheckoutForm() {
    let formIsValid = true;

    // پاک کردن خطاهای قبلی
    clearFieldError(
        customerName,
        customerNameError
    );

    clearFieldError(
        customerPhone,
        customerPhoneError
    );

    clearFieldError(
        customerCity,
        customerCityError
    );

    clearFieldError(
        postalCode,
        postalCodeError
    );

    clearFieldError(
        customerAddress,
        customerAddressError
    );


    // نام و نام خانوادگی
    if (customerName.value.trim().length < 3) {
        showFieldError(
            customerName,
            customerNameError,
            "لطفاً نام و نام خانوادگی خود را وارد کنید."
        );

        formIsValid = false;
    }


    // شماره موبایل
    const phoneValue =
        customerPhone.value.trim();

    if (!/^09\d{9}$/.test(phoneValue)) {
        showFieldError(
            customerPhone,
            customerPhoneError,
            "شماره تماس باید مانند 09123456789 باشد."
        );

        formIsValid = false;
    }


    // شهر
    if (customerCity.value.trim().length < 2) {
        showFieldError(
            customerCity,
            customerCityError,
            "لطفاً نام شهر را وارد کنید."
        );

        formIsValid = false;
    }


    // کد پستی
    const postalCodeValue =
        postalCode.value.trim();

    if (!/^\d{10}$/.test(postalCodeValue)) {
        showFieldError(
            postalCode,
            postalCodeError,
            "کد پستی باید دقیقاً ۱۰ رقم باشد."
        );

        formIsValid = false;
    }


    // آدرس
    if (customerAddress.value.trim().length < 10) {
        showFieldError(
            customerAddress,
            customerAddressError,
            "لطفاً آدرس کامل‌تری وارد کنید."
        );

        formIsValid = false;
    }

    return formIsValid;
}
checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formIsValid = validateCheckoutForm();

    if (!formIsValid) {
        showToast("لطفاً اطلاعات فرم را درست وارد کنید.");
        return;
    }

    if (shippingMethod.value === "") {
        showToast("لطفاً روش ارسال را انتخاب کنید.");
        shippingMethod.focus();
        return;
    }

    if (paymentMethod.value === "") {
        showToast("لطفاً روش پرداخت را انتخاب کنید.");
        paymentMethod.focus();
        return;
    }

    const subtotal = getCartSubtotal();

    const finalTotal =
        subtotal + selectedShippingCost;

    pendingOrder = {
        orderNumber: generateCode("ORD-", 7),

        trackingCode: generateCode("LB-", 6),

        referenceNumber: "—",

        customer: {
            name: customerName.value.trim(),
            phone: customerPhone.value.trim(),
            city: customerCity.value.trim(),
            postalCode: postalCode.value.trim(),
            address: customerAddress.value.trim()
        },

        items: shoppingCart.map(function (product) {
            return {
                name: product.name,
                price: Number(product.price),
                quantity: product.quantity || 1
            };
        }),

        subtotal: subtotal,

        shippingCost: selectedShippingCost,

        finalTotal: finalTotal,

        shippingMethod: shippingMethod.value,

        paymentMethod: paymentMethod.value,

        date: new Date().toLocaleString("fa-IR")
    };

    if (paymentMethod.value === "online") {
        pendingOrder.paymentLabel =
              "پرداخت اینترنتی";
        openPaymentModal();
    } else {
        pendingOrder.paymentLabel =
            "پرداخت در محل";

        pendingOrder.referenceNumber =
            "پرداخت در محل";

        closeCheckoutModal();

        receiptTitle.textContent =
            "سفارش با موفقیت ثبت شد";

        receiptDescription.textContent =
            "پرداخت سفارش هنگام تحویل انجام می‌شود.";

        completeOrder(pendingOrder);

        pendingOrder = null;
    }
});

document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        checkoutModal.classList.contains("show")
    ) {
        closeCheckoutModal();
    }
});
// ================================
// اعتبارسنجی درگاه پرداخت آزمایشی
// ================================

function validatePaymentForm() {
    let paymentIsValid = true;

    clearFieldError(
        cardNumber,
        cardNumberError
    );

    clearFieldError(
        cardCvv2,
        cardCvv2Error
    );

    cardExpiryError.textContent = "";

    clearFieldError(
        cardPassword,
        cardPasswordError
    );


    // شماره کارت
    const cardNumberValue =
        cardNumber.value.trim();

    if (
        cardNumberValue === "" ||
        !/^\d+$/.test(cardNumberValue)
    ) {
        showFieldError(
            cardNumber,
            cardNumberError,
            "شماره کارت را وارد کنید."
        );

        paymentIsValid = false;
    }


    // CVV2
    const cvv2Value =
        cardCvv2.value.trim();

    if (
        cvv2Value === "" ||
        !/^\d+$/.test(cvv2Value)
    ) {
        showFieldError(
            cardCvv2,
            cardCvv2Error,
            "CVV2 را وارد کنید."
        );

        paymentIsValid = false;
    }


    // تاریخ انقضا
    if (
        cardExpiryMonth.value === "" ||
        cardExpiryYear.value === ""
    ) {
        cardExpiryError.textContent =
            "تاریخ انقضا را انتخاب کنید.";

        paymentIsValid = false;
    }


    // رمز پویا
    const passwordValue =
        cardPassword.value.trim();

    if (
        passwordValue === "" ||
        !/^\d+$/.test(passwordValue)
    ) {
        showFieldError(
            cardPassword,
            cardPasswordError,
            "رمز پویا را وارد کنید."
        );

        paymentIsValid = false;
    }

    return paymentIsValid;
}
// ================================
// انجام پرداخت آزمایشی
// ================================

paymentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const paymentIsValid =
        validatePaymentForm();

    if (!paymentIsValid) {
        showToast(
            "اطلاعات پرداخت آزمایشی را درست وارد کنید."
        );

        return;
    }

    if (!pendingOrder) {
        showToast("سفارشی برای پرداخت وجود ندارد.");
        return;
    }

    paymentSubmitButton.disabled = true;

    paymentSubmitButton.textContent =
        "در حال پردازش پرداخت...";

    setTimeout(function () {
        pendingOrder.referenceNumber =
            generateCode("REF-", 10);

        pendingOrder.paymentStatus =
            "موفق";

        receiptTitle.textContent =
            "پرداخت با موفقیت انجام شد";

        receiptDescription.textContent =
              "پرداخت انجام شد و سفارش شما با موفقیت ثبت گردید.";

        closePaymentModal();

        completeOrder(pendingOrder);

        pendingOrder = null;

        paymentSubmitButton.disabled = false;

        paymentSubmitButton.textContent =
              "پرداخت";
    }, 1500);
});
// ================================
// بستن درگاه و فیش پرداخت
// ================================

closePaymentButton.addEventListener("click", function () {
    closePaymentModal();

    checkoutModal.classList.add("show");

    document.body.style.overflow = "hidden";
});

paymentModal.addEventListener("click", function (event) {
    if (event.target === paymentModal) {
        closePaymentModal();

        checkoutModal.classList.add("show");

        document.body.style.overflow = "hidden";
    }
});

closeReceiptButton.addEventListener("click", function () {
    receiptModal.classList.remove("show");

    document.body.style.overflow = "";
});

receiptModal.addEventListener("click", function (event) {
    if (event.target === receiptModal) {
        receiptModal.classList.remove("show");

        document.body.style.overflow = "";
    }
});
// ================================
// فرم تماس با ما
// ================================

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    showToast("پیام شما با موفقیت ارسال شد.");

    contactForm.reset();
});


// ================================
// منوی همبرگری موبایل
// ================================

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuToggle.textContent = "✕";

        menuToggle.setAttribute(
            "aria-label",
            "بستن منو"
        );
    } else {
        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-label",
            "باز کردن منو"
        );
    }
});


// بستن منو بعد از انتخاب لینک
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-label",
            "باز کردن منو"
        );
    });
});

// ================================
// جست‌وجو و فیلتر محصولات
// ================================

let activeFilter = "all";

function filterProducts() {
    const searchText =
        productSearch.value.trim().toLowerCase();

    let visibleProducts = 0;

    productCards.forEach(function (card) {
        const productTitle =
            card.dataset.title.toLowerCase();

        const productCategory =
            card.dataset.category;

        const matchesSearch =
            productTitle.includes(searchText);

        const matchesCategory =
            activeFilter === "all" ||
            productCategory === activeFilter;

        if (matchesSearch && matchesCategory) {
            card.classList.remove("hidden");
            visibleProducts++;
        } else {
            card.classList.add("hidden");
        }
    });

    const oldMessage =
        document.querySelector(".no-products-message");

    if (oldMessage) {
        oldMessage.remove();
    }

    if (visibleProducts === 0) {
        const message =
            document.createElement("p");

        message.classList.add("no-products-message");

        message.textContent =
            "محصولی با این مشخصات پیدا نشد.";

        productsGrid.appendChild(message);
    }
}

productSearch.addEventListener("input", function () {
    filterProducts();
});

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        filterProducts();
    });
});
// ================================
// اجرای اولیه سایت
// ================================

updateCart();