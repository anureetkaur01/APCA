function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Please enter username and password");
    return;
  }

  // TEMP validation (replace with backend API later)
  if (username === "admin" && password === "admin123") {
    window.location.href = "admin-dashboard.html";
  } else {
    alert("Invalid credentials");
  }
}
