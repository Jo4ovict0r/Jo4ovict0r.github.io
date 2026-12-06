document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initMobileMenu();
    initSkillFilters();
    initModals();
    initCopyEmail();
    initLiveClockPreview();
    initCurrentYear();
});

function initThemeToggle() {
    const html = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    const icon = toggleBtn.querySelector("i");
    const savedTheme = localStorage.getItem("portfolio-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const initialTheme = savedTheme || (prefersLight ? "light" : "dark");

    applyTheme(initialTheme);

    toggleBtn.addEventListener("click", () => {
        const nextTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        localStorage.setItem("portfolio-theme", nextTheme);
    });

    function applyTheme(theme) {
        html.setAttribute("data-theme", theme);
        if (icon) {
            icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
        }
        toggleBtn.setAttribute(
            "aria-label",
            theme === "dark" ? "Alternar para tema claro" : "Alternar para tema escuro"
        );
    }
}

function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    if (!menuToggle || !navMenu) return;

    const closeMenu = () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}

function initSkillFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const skillCards = document.querySelectorAll(".skill-card");
    if (!filterButtons.length || !skillCards.length) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const category = btn.getAttribute("data-filter");

            filterButtons.forEach((other) => {
                const isActive = other === btn;
                other.classList.toggle("active", isActive);
                other.setAttribute("aria-selected", String(isActive));
            });

            skillCards.forEach((card) => {
                const matches = category === "all" || card.getAttribute("data-category") === category;
                card.classList.toggle("is-hidden", !matches);
            });
        });
    });
}

function initModals() {
    const openButtons = document.querySelectorAll(".open-modal");
    const closeButtons = document.querySelectorAll(".close-modal");
    const dialogs = document.querySelectorAll("dialog");

    openButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const modalId = button.getAttribute("data-modal");
            const modal = document.getElementById(modalId);
            if (modal && typeof modal.showModal === "function") {
                modal.showModal();
            }
        });
    });

    closeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const modalId = button.getAttribute("data-modal");
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.close();
            }
        });
    });

    // Close modal when clicking outside .modal-body (on backdrop)
    dialogs.forEach((dialog) => {
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) {
                dialog.close();
            }
        });
    });
}

function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    const label = document.getElementById("copy-email-label");
    if (!copyBtn || !label) return;

    const email = copyBtn.getAttribute("data-email");
    let resetTimer;

    copyBtn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(email);
            showCopiedState();
        } catch {
            // Fallback for contexts without Clipboard API permissions
            const tempInput = document.createElement("input");
            tempInput.value = email;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand("copy");
            tempInput.remove();
            showCopiedState();
        }
    });

    function showCopiedState() {
        clearTimeout(resetTimer);
        label.textContent = "E-mail copiado!";
        resetTimer = setTimeout(() => {
            label.textContent = "Copiar E-mail";
        }, 2500);
    }
}

function initLiveClockPreview() {
    const clockEl = document.querySelector(".mock-clock");
    if (!clockEl) return;

    const updateClock = () => {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        clockEl.textContent = `${hh}:${mm}:${ss}`;
    };

    updateClock();
    setInterval(updateClock, 1000);
}

function initCurrentYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}
