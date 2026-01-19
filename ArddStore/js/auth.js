// cek login
function isLoggedIn(){
  return localStorage.getItem("login") === "true";
}

// logout
function logout(){
  localStorage.removeItem("login");
  window.location.href = "index.html";
}

// proteksi halaman / produk
function requireLogin(){
  if(!isLoggedIn()){
    window.location.href = "login.html";
  }
}
