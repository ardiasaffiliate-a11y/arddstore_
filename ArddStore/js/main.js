const SHEET_URL = "https://script.google.com/macros/s/AKfycbyLF_00SOS7Z2bW6_YJX8jh1Qy3Yel4pQc0Vujl5BkWokupbZHzJa2blzGC9-QQo6P3/exec";
const categoryList = document.getElementById("categoryList");
const productList = document.getElementById("productList");


/* Render kategori */

if (categoryList) {
  const params = new URLSearchParams(window.location.search);
  const activeCategory = params.get("category");

  categories.forEach(cat => {
    const card = document.createElement("div");
    card.className = "category-card";

    if (cat.name === activeCategory) {
      card.classList.add("active");
    }

    card.innerHTML = `
      <img src="${cat.image}" alt="${cat.name}">
      <p>${cat.name}</p>
    `;

    card.addEventListener("click", () => {
      filterProducts(cat.name);

      document
        .querySelectorAll(".category-card")
        .forEach(c => c.classList.remove("active"));
      card.classList.add("active");
    });

    categoryList.appendChild(card);
  });
}

/* Render produk */
products.forEach(p => {
  productList.innerHTML += `
    <div class="card" onclick="location.href='product.html?id=${p.id}'">
      <img src="${p.image}">
      <p>${p.name}</p>
      <b>${p.price}</b>
    </div>
  `;
});

function updateClock() {
  const clock = document.getElementById("clock");
  const now = new Date();
  clock.textContent = now.toLocaleTimeString("id-ID");
}

setInterval(updateClock, 1000);
updateClock();

fetch(SHEET_URL, {
  method: "POST",
  body: JSON.stringify({
    type: "visit",
    page: location.pathname
  })
});

fetch(SHEET_URL, {
  method: "POST",
  body: JSON.stringify({
    type: "login",
    username: usernameInput.value
  })
});

const overlay = document.getElementById("authOverlay");

document.getElementById("btnAuth").onclick = () => {
  overlay.style.display = "flex";
};

document.getElementById("closeAuth").onclick = () => {
  overlay.style.display = "none";
};


{const productList = document.getElementById("product-list");

function renderProducts(data) {
  productList.innerHTML = "";

  data.forEach(p => {
    productList.innerHTML += `
      <div class="product-card" onclick="openProduct(${p.id})">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
      </div>
    `;
  });
}

function filterCategory(category) {
  if (category === "All") {
    renderProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    renderProducts(filtered);
  }
}

function openProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

renderProducts(products);
};

const mapList = document.getElementById("mapList");

if (mapList) {
  maps.forEach(map => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${map.image}">
      <p>${map.name}</p>
    `;

    div.onclick = () => {
      window.location.href = `product.html?map=${map.id}`;
    };

    mapList.appendChild(div);
  });
}

const slider = document.getElementById("rbxSlider");
const rbxAmount = document.getElementById("rbxAmount");
const sumRbx = document.getElementById("sumRbx");
const sumPrice = document.getElementById("sumPrice");

const hargaPerRbx = 120; // GANTI SESUAI TOKO KAMU

function updateSummary() {
  const rbx = slider.value;
  const total = rbx * hargaPerRbx;

  rbxAmount.value = rbx + " R$";
  sumRbx.textContent = rbx;
  sumPrice.textContent = "Rp " + total.toLocaleString("id-ID");
}

// jalan pertama kali
updateSummary();

// saat slider digeser
slider.addEventListener("input", updateSummary);






