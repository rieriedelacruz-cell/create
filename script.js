
  
document.addEventListener("DOMContentLoaded", function () {
    const cover = document.getElementById("cover");
    const sections = document.querySelectorAll(".page-container");
    const navLinks = document.querySelectorAll(".sidebar a, #mobileMenu a");
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");

    // Initially show only cover
    sections.forEach(sec => {
        if (sec !== cover) sec.style.display = "none";
    });

    // Function to show a section by ID
    function showSection(id) {
        sections.forEach(sec => {
            sec.style.display = sec.id === id ? "block" : "none";
        });
    }

    // Add click listeners to all nav links
    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            cover.style.display = "none"; // hide cover
            showSection(targetId);

            // Close mobile menu if open
            if (!mobileMenu.classList.contains("hidden")) {
                mobileMenu.classList.add("hidden");
            }
        });
    });

    // Mobile menu toggle
    menuToggle.addEventListener("click", function () {
        // Instead of toggle hidden, use Tailwind's block/hidden properly
        if (mobileMenu.classList.contains("hidden")) {
            mobileMenu.classList.remove("hidden");
            mobileMenu.classList.add("block");
        } else {
            mobileMenu.classList.remove("block");
            mobileMenu.classList.add("hidden");
        }
    });
});