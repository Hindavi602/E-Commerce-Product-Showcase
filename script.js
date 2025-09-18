// Sample Products
const products = [
  // Clothing
  {
    name: "Stylish Jacket",
    category: "clothing",
    price: "$49.99",
    description: "A trendy jacket perfect for winter outings.",
    image: "images/jacket.jpeg"
  },
  {
    name: "Casual T-Shirt",
    category: "clothing",
    price: "$19.99",
    description: "Comfortable cotton T-shirt for everyday wear.",
    image: "images/tShirts.jpg"
  },
  {
    name: "Denim Jeans",
    category: "clothing",
    price: "$39.99",
    description: "Classic fit denim jeans with durable fabric.",
    image: "images/jeans.jpg"
  },
  {
    name: "Sneakers",
    category: "clothing",
    price: "$59.99",
    description: "Trendy sneakers for casual outings.",
    image: "images/sneakers.jpg"
  },
  {
    name: "Hoodie",
    category: "clothing",
    price: "$34.99",
    description: "Warm and cozy hoodie for all seasons.",
    image: "images/hoodies.jpeg"
  },

  // Electronics
  {
    name: "Wireless Headphones",
    category: "electronics",
    price: "$89.99",
    description: "High-quality sound with noise cancellation.",
    image: "images/headphones.jpg"
  },
  {
    name: "Smart Watch",
    category: "electronics",
    price: "$199.99",
    description: "Track fitness, notifications, and more.",
    image: "images/watch.jpeg"
  },
  {
    name: "Portable Speaker",
    category: "electronics",
    price: "$49.99",
    description: "Compact speaker with deep bass and Bluetooth support.",
    image: "images/speaker.jpg"
  },
  {
    name: "Power Bank",
    category: "electronics",
    price: "$24.99",
    description: "Fast-charging portable power bank.",
    image: "images/powerBank.jpg"
  },
  {
    name: "Fitness Bands",
    category: "electronics",
    price: "$59.99",
    description: "Monitor steps, heart rate, and sleep cycles.",
    image: "images/fitnessBand.jpg"
  },

  // Accessories
  {
    name: "Leather Wallet",
    category: "accessories",
    price: "$29.99",
    description: "Durable leather wallet with multiple slots.",
    image: "images/wallet.jpg"
  },
  {
    name: "Sunglasses",
    category: "accessories",
    price: "$19.99",
    description: "Stylish UV-protection sunglasses.",
    image: "images/sunglasses.jpg"
  },
  {
    name: "Backpacks",
    category: "accessories",
    price: "$39.99",
    description: "Spacious and durable backpack for daily use.",
    image: "images/backpacks.jpg"
  },
  {
    name: "Belts",
    category: "accessories",
    price: "$14.99",
    description: "Leather belt with classic buckle design.",
    image: "images/belts.jpg"
  },
  {
    name: "Bracelets",
    category: "accessories",
    price: "$12.99",
    description: "Stylish bracelet for casual wear.",
    image: "images/bracelets.jpg"
  },
  {
    name: "Perfumes",
    category: "accessories",
    price: "$49.99",
    description: "Long-lasting fragrance with a fresh aroma.",
    image: "images/perfumes.jpeg"
  }
];

const productGrid = document.getElementById("productGrid");
const searchBar = document.getElementById("searchBar");
const categoryFilter = document.getElementById("categoryFilter");
const themeToggle = document.getElementById("themeToggle");
const modal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const closeBtn = document.querySelector(".close");

// Load products
function displayProducts(list) {
  productGrid.innerHTML = "";
  list.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="info">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <p class="price">${product.price}</p>
      </div>
    `;
    card.addEventListener("click", () => openModal(product));
    productGrid.appendChild(card);
  });
}
displayProducts(products);

// Modal functions
function openModal(product) {
  modal.style.display = "flex";
  modalImage.src = product.image;
  modalTitle.textContent = product.name;
  modalCategory.textContent = "Category: " + product.category;
  modalDescription.textContent = product.description;
  modalPrice.textContent = product.price;
}
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };

// Search & Filter
function filterProducts() {
  const search = searchBar.value.toLowerCase();
  const category = categoryFilter.value;
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search) &&
    (category === "all" || p.category === category)
  );
  displayProducts(filtered);
}
searchBar.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// Dark/Light Mode
if(localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if(document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙";
  }
});
