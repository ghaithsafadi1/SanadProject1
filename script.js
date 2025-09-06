const featuredProducts = [
  {
    name: "Burnikk",
    desc: "Sexbomb",
    img: "assets/f1.jpg",
    price: 49.99,
    colors: ["Black", "White"],
    sizes: ["S", "M", "L"],
  },
  {
    name: "Kibal Batal",
    desc: "Kibal Black",
    img: "assets/f2.jpg",
    price: 59.99,
    colors: ["Red", "Blue"],
    sizes: ["M", "L", "XL"],
  },
  {
    name: "Very Nice",
    desc: "Salt msalet",
    img: "assets/f3.jpg",
    price: 39.99,
    colors: ["Yellow"],
    sizes: ["S", "L"],
  },
  {
    name: "Buldit",
    desc: "Salt msalet",
    img: "assets/f4.jpg",
    price: 29.99,
    colors: ["Pink", "Gray"],
    sizes: ["XS", "S", "M"],
  },
  {
    name: "Balakubak",
    desc: "Resin Msalet",
    img: "assets/f5.jpg",
    price: 54.99,
    colors: ["Green"],
    sizes: ["M", "L"],
  },
  {
    name: "Tiktilaok Manok",
    desc: "Sexbomb",
    img: "assets/f6.jpg",
    price: 44.99,
    colors: ["Orange", "Purple"],
    sizes: ["S", "XL"],
  },
];
const recommendedProducts = [
  {
    name: "Malise",
    desc: "No Shore",
    img: "assets/f7.jpg",
    price: 49.99,
    colors: ["Black", "Blue"],
    sizes: ["L", "XL"],
  },
  {
    name: "Kibal Batal",
    desc: "Kibal Black",
    img: "assets/f8.jpg",
    price: 59.99,
    colors: ["Red"],
    sizes: ["S", "M"],
  },
  {
    name: "Very Nice",
    desc: "Salt msalet",
    img: "assets/n1.jpg",
    price: 39.99,
    colors: ["White", "Yellow"],
    sizes: ["L", "XL"],
  },
  {
    name: "Kulangot",
    desc: "Salt",
    img: "assets/n2.jpg",
    price: 24.99,
    colors: ["Pink"],
    sizes: ["S", "M"],
  },
  {
    name: "Sipot Malapot",
    desc: "Salt",
    img: "assets/n3.jpg",
    price: 34.99,
    colors: ["Blue", "Green"],
    sizes: ["L"],
  },
  {
    name: "Pitiklan",
    desc: "Blick Kibal",
    img: "assets/n4.jpg",
    price: 44.99,
    colors: ["Black", "Gray"],
    sizes: ["S", "XL"],
  },
];

// Element References
const SignIn = document.querySelector(".Sign-in");
const LogIn = document.querySelector(".Log-in");
const formModal = document.getElementById("form-modal");
const closeBtn = document.querySelector(".close-btn");
const formModal2 = document.getElementById("form-modal2");
const closeBtn2 = document.querySelector(".close-btn2");
const searchInput = document.getElementById("search-input");
const ClearCart = document.querySelector(".checkout-btn");
const searchSuggestions = document.getElementById("search-suggestions");
const allProducts = [...featuredProducts, ...recommendedProducts];

// --- Search Functionality ---

function searchProducts(query) {
  const lowerQuery = query.toLowerCase();
  return allProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.desc.toLowerCase().includes(lowerQuery)
  );
}

function renderSearchResults(products) {
  const featuredContainer = document.getElementById("featured-products");
  const recommendedContainer = document.getElementById("recommended-products");
  featuredContainer.innerHTML = "";
  recommendedContainer.innerHTML = "";
  if (products.length === 0) {
    featuredContainer.innerHTML =
      '<p style="text-align: center; font-size: 1.8rem; margin-top: 50px;">No products found.</p>';
    return;
  }
  products.forEach((product) => {
    const card = createProductCard(product);
    featuredContainer.appendChild(card);
  });
}

function renderSuggestions(products) {
  searchSuggestions.innerHTML = "";
  if (products.length > 0) {
    searchSuggestions.style.display = "block";
    products.forEach((product) => {
      const item = document.createElement("div");
      item.classList.add("suggestion-item");
      item.textContent = product.name;
      item.addEventListener("click", () => {
        searchInput.value = product.name;
        renderSearchResults(searchProducts(product.name));
        searchSuggestions.style.display = "none";
      });
      searchSuggestions.appendChild(item);
    });
  } else {
    searchSuggestions.style.display = "none";
  }
}

// Event Listeners for Search
searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim();
  if (query === "") {
    searchSuggestions.style.display = "none";
    renderProducts(featuredProducts, "featured-products");
    renderProducts(recommendedProducts, "recommended-products");
  } else {
    const results = searchProducts(query);
    renderSearchResults(results);
    renderSuggestions(results);
  }
});

searchInput.addEventListener("focus", () => {
  const query = searchInput.value.trim();
  if (query !== "") {
    const results = searchProducts(query);
    renderSuggestions(results);
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-bar")) {
    searchSuggestions.style.display = "none";
  }
});

function createProductCard(product) {
  const div = document.createElement("div");
  div.classList.add("product-card");
  div.innerHTML = `<img src="${product.img}" alt="${product.name}"><h3>${product.name}</h3><p>${product.desc}</p>`;
  div.addEventListener("click", () => {
    document.getElementById("modal-img").src = product.img;
    document.getElementById("modal-name").textContent = product.name;
    document.getElementById(
      "modal-desc"
    ).textContent = `$${product.price.toFixed(2)}`;

    const colorList = document.getElementById("color-list");
    const sizeList = document.getElementById("size-list");
    colorList.innerHTML = "";
    sizeList.innerHTML = "";

    if (product.colors && product.colors.length > 0) {
      document.getElementById("modal-colors").style.display = "block";
      product.colors.forEach((color) => {
        const colorDiv = document.createElement("div");
        colorDiv.classList.add("option-item", "color-option");
        colorDiv.style.backgroundColor = color;
        colorDiv.addEventListener("click", () => {
          document
            .querySelectorAll("#color-list .color-option")
            .forEach((item) => item.classList.remove("selected"));
          colorDiv.classList.add("selected");
        });
        colorList.appendChild(colorDiv);
      });
    } else {
      document.getElementById("modal-colors").style.display = "none";
    }

    if (product.sizes && product.sizes.length > 0) {
      document.getElementById("modal-sizes").style.display = "block";
      product.sizes.forEach((size) => {
        const sizeDiv = document.createElement("div");
        sizeDiv.textContent = size;
        sizeDiv.classList.add("option-item", "size-option");
        sizeDiv.addEventListener("click", () => {
          document
            .querySelectorAll("#size-list .size-option")
            .forEach((item) => item.classList.remove("selected"));
          sizeDiv.classList.add("selected");
        });
        sizeList.appendChild(sizeDiv);
      });
    } else {
      document.getElementById("modal-sizes").style.display = "none";
    }

    document.getElementById("add-to-cart-btn").onclick = () => {
      const selectedColor = document.querySelector("#color-list .selected");
      const selectedSize = document.querySelector("#size-list .selected");

      if (product.colors.length > 0 && !selectedColor) {
        showToast("Please select a color.");
        return;
      }
      if (product.sizes.length > 0 && !selectedSize) {
        showToast("Please select a size.");
        return;
      }

      addToCart({
        ...product,
        selectedColor: selectedColor ? selectedColor.textContent : null,
        selectedSize: selectedSize ? selectedSize.textContent : null,
      });
    };

    document.getElementById("product-modal").style.display = "flex";
  });
  return div;
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartCount = 0;
let subtotal = 0;

function addToCart(product) {
  const existingProduct = cart.find(
    (item) =>
      item.name === product.name &&
      item.selectedColor === product.selectedColor &&
      item.selectedSize === product.selectedSize
  );
  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateCart();
  document.getElementById("product-modal").style.display = "none";
  showToast(`${product.name} Added Successfully!`);
}

function updateCart() {
  cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  document.querySelector(".badge").textContent = cartCount;
  document.querySelector(
    ".basket-header h3"
  ).textContent = `My Cart (${cartCount} items)`;
  const basketBody = document.querySelector(".basket-body");
  basketBody.innerHTML =
    cart.length > 0
      ? cart
          .map(
            (item, index) => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-info">
                <p><strong>${item.name}</strong></p>
                <p>${
                  item.selectedColor ? `Color: ${item.selectedColor}` : ""
                } ${item.selectedSize ? `Size: ${item.selectedSize}` : ""}</p>
                <p>Price: $${item.price.toFixed(2)}</p>
                <div class="quantity-controls">
                    <button onclick="decreaseQuantity(${index})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQuantity(${index})">+</button>
                </div>
            </div>
            <button class="remove-cart" onclick="removeFromCart(${index})">Remove</button>
        </div>`
          )
          .join("")
      : "Your Cart is empty";
  document.querySelector(
    ".basket-footer strong"
  ).textContent = `$${subtotal.toFixed(2)}`;
  saveCart();
  basketBody.scrollTop = 0;
}

ClearCart.addEventListener("click", ClearFromCart);
function removeFromCart(index) {
  const removedProduct = cart[index];
  cart.splice(index, 1);
  saveCart();
  updateCart();
  showToast(`${removedProduct.name} Removed Successfully!`);
}
function ClearFromCart() {
  cart = [];
  saveCart();
  updateCart();
  showToast(`Cart Cleared Successfully!`);
}
function increaseQuantity(index) {
  cart[index].quantity += 1;
  saveCart();
  updateCart();
}
function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  updateCart();
}
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
updateCart();
function toggleBasket() {
  document.getElementById("basket").classList.toggle("open");
}
const productModal = document.getElementById("product-modal");
const closeProductBtn = document.querySelector(".close-product-btn");
closeProductBtn.addEventListener("click", () => {
  productModal.style.display = "none";
});
window.addEventListener("click", (e) => {
  if (e.target === productModal) {
    productModal.style.display = "none";
  }
});
function renderProducts(products, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = ""; // Clear existing products before rendering
  products.forEach((product) => {
    container.appendChild(createProductCard(product));
  });
}
renderProducts(featuredProducts, "featured-products");
renderProducts(recommendedProducts, "recommended-products");
SignIn.addEventListener("click", () => {
  formModal.style.display = "flex";
});
closeBtn.addEventListener("click", () => {
  formModal.style.display = "none";
});
window.addEventListener("click", (e) => {
  if (e.target == formModal) formModal.style.display = "none";
});
LogIn.addEventListener("click", () => {
  formModal2.style.display = "flex";
});
closeBtn2.addEventListener("click", () => {
  formModal2.style.display = "none";
});
window.addEventListener("click", (e) => {
  if (e.target == formModal2) formModal2.style.display = "none";
});
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}
const themeToggle = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "🌙";
} else {
  themeToggle.textContent = "🌞";
}
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌞";
    localStorage.setItem("theme", "light");
  }
});
let currentSlide = 0;
const slides = document.querySelectorAll(".hero-slider .slide");
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 4000);
// --- New Scroll Animation Code ---

document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".hidden");

  const isElementInViewport = (el) => {
    const rect = el.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight)
    );
  };

  const handleScrollAnimation = () => {
    animatedElements.forEach((el) => {
      if (isElementInViewport(el)) {
        el.classList.add("show");
      }
    });
  };

  // Initial check on page load
  handleScrollAnimation();

  // Listen for scroll events
  window.addEventListener("scroll", handleScrollAnimation);
});
