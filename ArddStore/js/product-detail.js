const params = new URLSearchParams(window.location.search);
const productId = parseInt(params.get("id"));

const product = products.find(p => p.id === productId);

if (!product) {
  alert("Produk tidak ditemukan");
  location.href = "index.html";
}

document.getElementById("productImage").src = product.image;
document.getElementById("productName").textContent = product.name;
document.getElementById("productPrice").textContent = product.price;
document.getElementById("productDesc").textContent = product.desc;
document.getElementById("sellerNote").textContent = product.sellerNote;

// TOGGLE DESKRIPSI
const toggleBtn = document.getElementById("toggleDesc");
const descBox = document.getElementById("productDesc");

toggleBtn.onclick = () => {
  if (descBox.style.display === "none") {
    descBox.style.display = "block";
    toggleBtn.textContent = "Sembunyikan Deskripsi";
  } else {
    descBox.style.display = "none";
    toggleBtn.textContent = "Tampilkan Deskripsi";
  }
};

// VALIDASI FORM
document.getElementById("orderForm").onsubmit = (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const note = document.getElementById("note").value;

  if (!username) {
    alert("Data wajib diisi!");
    return;
  }

  fetch(SHEET_URL, {
    method: "POST",
    body: JSON.stringify({
      type: "order",
      product: product.name,
      price: product.price,
      username: username,
      note: note
    })
  });

  alert("Pesanan berhasil dikirim!");
};

let qty = 1;
const price = 1548500; // harga asli angka

const qtyValue = document.getElementById("qtyValue");
const totalPrice = document.getElementById("totalPrice");
const priceUnit = document.getElementById("priceUnit");

function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

document.getElementById("plusQty").addEventListener("click", () => {
  qty++;
  updateSummary();
});

document.getElementById("minusQty").addEventListener("click", () => {
  if (qty > 1) {
    qty--;
    updateSummary();
  }
});

function updateSummary() {
  qtyValue.innerText = qty;
  priceUnit.innerText = formatRupiah(price);
  totalPrice.innerText = formatRupiah(price * qty);
}

updateSummary();

if (product) {
  document.getElementById("productName").innerText = product.name;
  document.getElementById("productImage").src = product.image;
  document.getElementById("productDesc").innerText = product.description;
  document.getElementById("productPrice").innerText =
    "Rp " + product.price.toLocaleString("id-ID");
}


