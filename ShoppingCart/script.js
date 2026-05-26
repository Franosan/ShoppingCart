"use strict";

const state = {
  cart: 0,
  total: 0,

  products: [
    {
      id: crypto.randomUUID(),
      model: "Samsung Galaxy S8",
      price: 399.99,
      quantity: 1,
    },
    {
      id: crypto.randomUUID(),
      model: "Google Pixel",
      price: 499.99,
      quantity: 1,
    },
    {
      id: crypto.randomUUID(),
      model: "Xiaomi Redmi Note 2",
      price: 699.99,
      quantity: 1,
    },
    {
      id: crypto.randomUUID(),
      model: "Samsung Galaxy S7",
      price: 599.99,
      quantity: 1,
    },
  ],

  increaseProductQuantity(id) {
    this.products.find((elem) => elem.id === id).quantity++;
  },

  decreaseProductQuantity(id) {
    this.products.find((elem) => elem.id === id).quantity--;
  },

  getProductQuantity(id) {
    return this.products.find((elem) => elem.id === id).quantity;
  },

  getCartQuantity(products) {
    this.cart = products.reduce((acc, elem) => (acc += elem.quantity), 0);
    return this.cart;
  },

  getTotalPrice(products) {
    this.total = products
      .reduce((acc, elem) => (acc += elem.price * elem.quantity), 0)
      .toFixed(2);
    return this.total;
  },
};

const listEl = document.querySelector(".list");
function renderStartingState() {
  state.products.forEach((elem, i) => {
    const listItem = document.createElement("li");
    listItem.classList.add("list-item");
    listItem.dataset.id = `${elem.id}`;
    listEl.appendChild(listItem);

    const listItemInfo = document.createElement("div");
    listItemInfo.classList.add("list-item-info");
    const listItemQuantity = document.createElement("div");
    listItemQuantity.classList.add("count-box");
    listItem.append(listItemInfo, listItemQuantity);

    const phoneImage = document.createElement("img");
    phoneImage.classList.add("img");
    phoneImage.src = `phone-${i}.png`;
    const productBox = document.createElement("div");
    productBox.classList.add("product-box");
    listItemInfo.append(phoneImage, productBox);

    const productModel = document.createElement("h2");
    productModel.classList.add("product-heading");
    productModel.textContent = `${elem.model}`;
    const productPrice = document.createElement("p");
    productPrice.classList.add("product-price");
    productPrice.textContent = `$${elem.price}`;
    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove");
    removeBtn.textContent = "Remove";
    removeBtn.dataset.id = `${elem.id}`;
    productBox.append(productModel, productPrice, removeBtn);

    const increaseBtn = document.createElement("button");
    increaseBtn.classList.add("btn-increase");
    increaseBtn.dataset.id = `${elem.id}`;
    increaseBtn.dataset.id = `${elem.id}`;
    const productQuantity = document.createElement("p");
    productQuantity.classList.add("count");
    productQuantity.textContent = `${elem.quantity}`;
    productQuantity.dataset.id = `${elem.id}`;
    productQuantity.dataset.id = `${elem.id}`;
    const decreaseBtn = document.createElement("button");
    decreaseBtn.classList.add("btn-decrease");
    decreaseBtn.dataset.id = `${elem.id}`;
    decreaseBtn.dataset.id = `${elem.id}`;
    listItemQuantity.append(increaseBtn, productQuantity, decreaseBtn);

    const increaseIcon = document.createElement("i");
    increaseIcon.classList.add("fa-solid", "fa-angle-up");
    increaseIcon.dataset.id = `${elem.id}`;
    increaseBtn.appendChild(increaseIcon);

    const decreaseIcon = document.createElement("i");
    decreaseIcon.classList.add("fa-solid", "fa-angle-down");
    decreaseIcon.dataset.id = `${elem.id}`;
    decreaseBtn.appendChild(decreaseIcon);
  });
}
renderStartingState();

const cartTotalEl = document.querySelector(".cart-total");
const totalEl = document.querySelector(".total-price");
const clearEl = document.querySelector(".clear");
const removeBtnEl = document.querySelectorAll(".remove");
const increaseBtnEl = document.querySelectorAll(".btn-increase");
const decreaseBtnEl = document.querySelectorAll(".btn-decrease");
const productQuantityEl = document.querySelectorAll(".count");

function renderCartAndPrice() {
  const cartQuantity = cartTotalEl.textContent;
  cartTotalEl.textContent = state.getCartQuantity(state.products);

  const totalPrice = totalEl.textContent;
  totalEl.textContent = `$${state.getTotalPrice(state.products)}`;
}

function renderProductQuantity() {
  productQuantityEl.forEach((num) => {
    const parent = num.closest("li");
    const productQuantity = num.textContent;
    num.textContent = state.getProductQuantity(num.dataset.id);
  });
}

removeBtnEl.forEach((btn) => {
  const parent = btn.closest("li");
  btn.addEventListener("click", function () {
    state.products = state.products.filter(
      (elem) => elem.id !== btn.dataset.id,
    );
    parent.remove();
    state.getCartQuantity(state.products);
    state.getTotalPrice(state.products);
    renderCartAndPrice();
  });
});

increaseBtnEl.forEach((btn) => {
  btn.addEventListener("click", function () {
    state.increaseProductQuantity(btn.dataset.id);
    state.getCartQuantity(state.products);
    state.getTotalPrice(state.products);
    renderCartAndPrice();
    renderProductQuantity();
  });
});

decreaseBtnEl.forEach((btn) => {
  const parent = btn.closest("li");
  btn.addEventListener("click", function () {
    state.decreaseProductQuantity(btn.dataset.id);
    state.products = state.products.filter((elem) =>
      elem.quantity > 0 ? elem : parent.remove(),
    );
    state.getCartQuantity(state.products);
    state.getTotalPrice(state.products);
    renderCartAndPrice();
    renderProductQuantity();
  });
});

clearEl.addEventListener("click", function () {
  state.products.splice(0, state.products.length);
  listEl.remove();
  state.getCartQuantity(state.products);
  state.getTotalPrice(state.products);
  renderCartAndPrice();
});
