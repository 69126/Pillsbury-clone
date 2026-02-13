// =============================
// 1️⃣ Button Click Interaction
// =============================

const productBtn = document.getElementById("productBtn");

productBtn.addEventListener("click", function () {
    alert("Redirecting to all Pillsbury Products!");
});


// =============================
// 2️⃣ Show / Hide Featured Section
// =============================

const featuredSection = document.getElementById("featuredSection");

productBtn.addEventListener("dblclick", function () {
    if (featuredSection.style.display === "none") {
        featuredSection.style.display = "block";
    } else {
        featuredSection.style.display = "none";
    }
});


// =============================
// 3️⃣ Hero Image Slider
// =============================

const heroImage = document.getElementById("heroImage");

const images = [
    "imageshero.png",
    "recipe1.png",
    "recipe2.png"
];

let index = 0;

heroImage.addEventListener("click", function () {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    heroImage.src = images[index];
});


// =============================
// 4️⃣ Interactive Navigation Highlight
// =============================

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {

        navItems.forEach(function(nav) {
            nav.style.backgroundColor = "";
        });

        item.style.backgroundColor = "#001f66";
    });
});
// =============================
// 5️⃣ Dark Mode Toggle (With LocalStorage)
// =============================

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Check saved theme when page loads
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    themeToggle.textContent = "Light Mode";
}

themeToggle.addEventListener("click", function () {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "Dark Mode";
    }
});
// =============================
// 6️⃣ Social Icons Click Interaction
// =============================

const socialIcons = document.querySelectorAll(".social-icons img");

socialIcons.forEach((icon) => {
    icon.addEventListener("click", () => {
        let url = "";
        if (icon.src.includes("fb_icon")) {
            url = "https://www.facebook.com/PillsburyIndia/"; // Facebook URL
        } else if (icon.src.includes("insta_icon")) {
            url = "https://www.instagram.com/pillsbury_in/"; // Instagram URL
        } else if (icon.src.includes("yt_icon")) {
            url = "https://www.youtube.com/channel/UCpE1rpETjD1L9sNDSoJBdTA"; // YouTube URL
        }
        window.open(url, "_blank"); // Open in new tab
    });
});