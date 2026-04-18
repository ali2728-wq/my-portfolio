// ننتظر تحميل الصفحة
window.addEventListener("DOMContentLoaded", () => {

    // =========================
    // ✨ SCROLL REVEAL
    // =========================
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.15 });

    elements.forEach(el => observer.observe(el));


    // =========================
    // 📱 MOBILE MENU
    // =========================
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav-links");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("show");
        });

        // يسكر لما تضغط على رابط
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("show");
            });
        });
    }


    // =========================
    // 🌙 DARK / LIGHT MODE
    // =========================
    const themeBtn = document.getElementById("theme-toggle");

    if (themeBtn) {

        // تحميل الوضع المحفوظ
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "light") {
            document.body.classList.add("light");
            themeBtn.textContent = "☀️";
        }

        // عند الضغط
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("light");

            if (document.body.classList.contains("light")) {
                themeBtn.textContent = "☀️";
                localStorage.setItem("theme", "light");
            } else {
                themeBtn.textContent = "🌙";
                localStorage.setItem("theme", "dark");
            }
        });
    }

});
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});