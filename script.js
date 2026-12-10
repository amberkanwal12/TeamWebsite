
document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("theme-toggle");

    if (!themeToggle) {
        console.error("Dark Mode button not found!");
        return;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("team-alpha-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Light Mode";
    }

    // Toggle theme
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDarkMode =
            document.body.classList.contains("dark-mode");

        if (isDarkMode) {
            themeToggle.textContent = "☀️ Light Mode";
            localStorage.setItem("team-alpha-theme", "dark");
        } else {
            themeToggle.textContent = "🌙 Dark Mode";
            localStorage.setItem("team-alpha-theme", "light");
        }

    });

});
