function toggleSidebar() {
    const sidebar = document.querySelector(".sidebar");
    const content = document.querySelector(".content");

    sidebar.classList.toggle("hidden");
    content.classList.toggle("expanded");
  }

  function logout() {
    window.location.href = "admin-login.html";
  }