/* =========================================
   THE GOTHAM GRID
   CASE FILE 026
   MAIN APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================
       01. ELEMENTS
    ===================================== */

    const header = document.querySelector(".topbar");

    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    const navLinks = document.querySelectorAll(".nav-link");

    const maxWidthControl = document.getElementById("max-width-control");
    const maxWidthValue = document.getElementById("max-width-value");

    const containerWidthControl = document.getElementById(
        "container-width-control",
    );

    const containerWidthValue = document.getElementById(
        "container-width-value",
    );

    const containerMarginValue = document.getElementById(
        "container-margin-value",
    );

    const stageViewport = document.getElementById("stage-viewport");
    const stageContainer = document.getElementById("stage-container");

    const actualWidth = document.getElementById("actual-width");
    const actualMax = document.getElementById("actual-max");
    const actualPosition = document.getElementById("actual-position");

    const labConsoleMessage = document.getElementById("lab-console-message");

    const labReset = document.getElementById("lab-reset");

    /* =====================================
       02. HEADER SCROLL EFFECT
    ===================================== */

    const updateHeader = () => {
        if (!header) return;

        header.classList.toggle("is-scrolled", window.scrollY > 20);
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true,
    });

    /* =====================================
       03. MOBILE NAVIGATION
    ===================================== */

    const closeMenu = () => {
        if (!menuToggle || !mainNav) return;

        mainNav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

        document.body.classList.remove("menu-open");
    };

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("open");

            document.body.classList.toggle("menu-open");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        mainNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (event) => {
            const clickedInside =
                mainNav.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInside) {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 700) {
                closeMenu();
            }
        });
    }

    /* =====================================
    04. FIXED NAVIGATION
    ===================================== */

    if (mainNav && header) {
        // Navigation sections
        const navigationSections = Array.from(navLinks)
            .map((link) => {
                const target = document.querySelector(
                    link.getAttribute("href"),
                );

                return {
                    link,
                    target,
                };
            })
            .filter((item) => item.target);

        // Update fixed navigation
        const updateNavigation = () => {
            const headerHeight = header.offsetHeight;

            const navHeight = mainNav.offsetHeight;

            const shouldFix = window.scrollY > 5;

            mainNav.classList.toggle("is-fixed", shouldFix);

            // Update scroll offset
            document.documentElement.style.scrollPaddingTop = `${headerHeight + navHeight + 15}px`;
        };

        // Active section tracking
        const updateActiveNavigation = () => {
            const headerHeight = header.offsetHeight;

            const navHeight = mainNav.offsetHeight;

            const activationPoint =
                window.scrollY + headerHeight + navHeight + 60;

            let currentSection = navigationSections[0];

            navigationSections.forEach((item) => {
                const sectionTop =
                    item.target.getBoundingClientRect().top + window.scrollY;

                if (activationPoint >= sectionTop) {
                    currentSection = item;
                }
            });

            // Update active links
            navigationSections.forEach((item) => {
                const isActive = item === currentSection;

                item.link.classList.toggle("active", isActive);

                if (isActive) {
                    item.link.setAttribute("aria-current", "location");
                } else {
                    item.link.removeAttribute("aria-current");
                }
            });
        };

        // Combined scroll update
        const updateNavigationState = () => {
            updateNavigation();

            updateActiveNavigation();
        };

        // Initial state
        updateNavigationState();

        // Scroll
        window.addEventListener("scroll", updateNavigationState, {
            passive: true,
        });

        // Resize
        window.addEventListener("resize", updateNavigationState, {
            passive: true,
        });

        // Navigation click
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                const target = document.querySelector(
                    link.getAttribute("href"),
                );

                if (!target) return;

                // Update active state immediately
                navigationSections.forEach((item) => {
                    const isActive = item.link === link;

                    item.link.classList.toggle("active", isActive);
                });
            });
        });
    }

    /* =====================================
       04. SMOOTH SCROLLING
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });
    });

    /* =====================================
       05. LABORATORY STATE
    ===================================== */

    const labState = {
        maxWidth: 900,
        width: 100,
        margin: "auto",
    };

    const updateLab = () => {
        if (
            !stageViewport ||
            !stageContainer ||
            !maxWidthControl ||
            !containerWidthControl
        ) {
            return;
        }

        const viewportWidth = stageViewport.clientWidth;

        stageContainer.style.width = `${labState.width}%`;
        stageContainer.style.maxWidth = `${labState.maxWidth}px`;
        stageContainer.style.marginInline =
            labState.margin === "auto" ? "auto" : "0";

        const renderedWidth = stageContainer.getBoundingClientRect().width;
        const leftPosition =
            stageContainer.getBoundingClientRect().left -
            stageViewport.getBoundingClientRect().left;

        const rightPosition = viewportWidth - leftPosition - renderedWidth;

        if (maxWidthValue) {
            maxWidthValue.textContent = `${labState.maxWidth}px`;
        }

        if (containerWidthValue) {
            containerWidthValue.textContent = `${labState.width}%`;
        }

        if (containerMarginValue) {
            containerMarginValue.textContent = labState.margin;
        }

        if (actualWidth) {
            actualWidth.textContent = `${Math.round(renderedWidth)}px`;
        }

        if (actualMax) {
            actualMax.textContent = `${labState.maxWidth}px`;
        }

        if (actualPosition) {
            actualPosition.textContent =
                labState.margin === "auto" ? "Centered" : "Left aligned";
        }

        updateMarginButtons();

        updateConsole({
            viewportWidth,
            renderedWidth,
            leftPosition,
            rightPosition,
        });
    };

    /* =====================================
       06. MARGIN BUTTONS
    ===================================== */

    const marginButtons = document.querySelectorAll(
        ".margin-option[data-margin]",
    );

    const updateMarginButtons = () => {
        marginButtons.forEach((button) => {
            const isActive = button.dataset.margin === labState.margin;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });
    };

    marginButtons.forEach((button) => {
        button.addEventListener("click", () => {
            labState.margin = button.dataset.margin;

            updateLab();
        });
    });

    /* =====================================
       07. MAX-WIDTH CONTROL
    ===================================== */

    if (maxWidthControl) {
        labState.maxWidth = Number(maxWidthControl.value);

        maxWidthControl.addEventListener("input", () => {
            labState.maxWidth = Number(maxWidthControl.value);

            updateLab();
        });
    }

    /* =====================================
       08. WIDTH CONTROL
    ===================================== */

    if (containerWidthControl) {
        labState.width = Number(containerWidthControl.value);

        containerWidthControl.addEventListener("input", () => {
            labState.width = Number(containerWidthControl.value);

            updateLab();
        });
    }

    /* =====================================
       09. LABORATORY CONSOLE
    ===================================== */

    const updateConsole = ({
        viewportWidth,
        renderedWidth,
        leftPosition,
        rightPosition,
    }) => {
        if (!labConsoleMessage) return;

        const isCentered = Math.abs(leftPosition - rightPosition) < 2;

        let message = "";

        if (labState.margin === "auto" && isCentered) {
            message =
                "SYSTEM: Container centered successfully. " +
                "Automatic horizontal margins distribute free space.";
        } else if (labState.margin === "auto") {
            message =
                "SYSTEM: Automatic margins applied. " +
                "The container currently fills most or all available space.";
        } else {
            message =
                "SYSTEM: Container aligned to the left. " +
                "Horizontal margins are set to zero.";
        }

        if (renderedWidth >= viewportWidth - 1) {
            message += " The container occupies the full available width.";
        }

        labConsoleMessage.textContent = message;
    };

    /* =====================================
       10. RESET LABORATORY
    ===================================== */

    if (labReset) {
        labReset.addEventListener("click", () => {
            labState.maxWidth = 900;
            labState.width = 100;
            labState.margin = "auto";

            if (maxWidthControl) {
                maxWidthControl.value = 900;
            }

            if (containerWidthControl) {
                containerWidthControl.value = 100;
            }

            updateLab();
        });
    }

    /* =====================================
       11. COPY CODE
    ===================================== */

    const copyButtons = document.querySelectorAll(".copy-code");

    copyButtons.forEach((button) => {
        button.addEventListener("click", async () => {
            const code = button.dataset.copy;

            if (!code) return;

            const originalText = button.textContent;

            try {
                await navigator.clipboard.writeText(code);

                button.textContent = "COPIED ✓";
                button.classList.add("copied");
            } catch (error) {
                button.textContent = "COPY FAILED";

                console.error("Clipboard error:", error);
            }

            window.setTimeout(() => {
                button.textContent = originalText;
                button.classList.remove("copied");
            }, 1800);
        });
    });

    /* =====================================
       12. START FINAL TASK
    ===================================== */

    const startTest = document.getElementById("start-test");
    const knowledgeCheck = document.getElementById("knowledge-check");

    if (startTest && knowledgeCheck) {
        startTest.addEventListener("click", () => {
            knowledgeCheck.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });
    }

    /* =====================================
       13. INITIALIZE
    ===================================== */

    updateLab();

    window.addEventListener("resize", updateLab, {
        passive: true,
    });
});
