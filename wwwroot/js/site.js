const sidebarToggle = document.querySelector(".sidebar-toggle");
const sidebar = document.querySelector(".app-sidebar");

sidebarToggle?.addEventListener("click", () => {
    sidebar?.classList.toggle("is-open");
});
