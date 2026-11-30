/* =========================================================
   MARCELLINO PORTFOLIO — CERTIFICATE DOCUMENT UPDATE
   Smooth navigation | Projects | Certificates | Theme
   Education / Experience dialog | Search | Responsive UI
========================================================= */
(() => {
    "use strict";

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
    const body = document.body;
    const header = $("header");
    const navMenu = $("#navMenu");
    const menuButton = $(".menu-btn");
    const themeButton = $("#theme-toggle");
    const progressBar = $("#progress-bar");
    const topButton = $("#topBtn");
    const projectGrid = $(".project-grid");
    const projectSearch = $("#projectSearch");
    const projectEmpty = $("#projectEmpty");
    const toast = $("#toastNotification");
    const popup = $("#educationPopup");
    const popupImage = $("#popupImage");
    const popupPdf = $("#popupPdf");
    const popupPdfOpen = $("#popupPdfOpen");
    const popupImageFallback = $("#popupImageFallback");
    const popupFallbackTitle = $("#popupFallbackTitle");
    const popupFallbackText = $("#popupFallbackText");
    const popupTitle = $("#popupTitle");
    const popupDescription = $("#popupDescription");
    const popupTags = $("#popupTags");
    const closePopupButton = $("#closeEducation");
    const copyEmailButton = $("#copyEmail");
    const currentYear = $("#currentYear");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const projectCards = $$(".project-card");
    const filterButtons = $$(".filter-btn");
    const navLinks = $$('#navMenu a[href^="#"]');
    const pageSections = $$("section[id]");
    const projectData = Array.isArray(window.PORTFOLIO_PROJECTS)
        ? window.PORTFOLIO_PROJECTS
        : [];

    let toastTimer = 0;
    let navigationFrame = 0;
    let navigationTargetId = null;
    let navigationTimer = 0;
    let previousFocus = null;
    let activeProjectFilter = "all";
    let activeProjectSearch = "";
    let activePopupData = null;

    /* -------------------- V11 CINEMATIC PIXEL PORTRAIT LOADER -------------------- */
    const loader = $("#loader");
    const loaderCanvas = $("#loaderPortrait");
    const loaderFallback = $("#loaderPortraitFallback");
    const loaderPercent = $("#loaderPercent");
    const loaderProgress = $("#loaderProgress");
    const loaderStatus = $("#loaderStatus");
    const loaderPhase = $("#loaderPhase");
    const loaderStatusCode = $("#loaderStatusCode");
    let loaderHidden = false;
    let loaderHideTimer = 0;
    let loaderAnimationFrame = 0;
    let loaderAnimationDone = false;
    let loaderImageReady = false;
    let pageLoadComplete = false;
    let loaderAnimationEndAt = 0;
    let loaderAnimationStartAt = 0;
    const loaderStartedAt = performance.now();
    const minimumLoaderDuration = 1200;
    let introSeen = false;
    try { introSeen = sessionStorage.getItem("portfolioIntroSeen") === "1"; } catch (_) {}

    const clamp01 = (value) => Math.max(0, Math.min(1, value));
    const easeOutQuint = (value) => 1 - Math.pow(1 - value, 5);

    function setLoaderProgress(percent, status, phase, code) {
        const safePercent = Math.max(0, Math.min(100, Math.round(percent)));
        if (loaderPercent) loaderPercent.textContent = `${String(safePercent).padStart(2, "0")}%`;
        if (loaderProgress) loaderProgress.style.width = `${safePercent}%`;
        if (loaderStatus && status) loaderStatus.textContent = status;
        if (loaderPhase && phase) loaderPhase.innerHTML = phase;
        if (loaderStatusCode && code) loaderStatusCode.textContent = code;
    }

    function stopLoaderAnimation() {
        if (loaderAnimationFrame) {
            window.cancelAnimationFrame(loaderAnimationFrame);
            loaderAnimationFrame = 0;
        }
    }

    function showLoaderFallback() {
        stopLoaderAnimation();
        loaderAnimationDone = true;
        loaderImageReady = true;
        if (loaderCanvas) loaderCanvas.hidden = true;
        if (loaderFallback) loaderFallback.hidden = false;
        setLoaderProgress(100, "Ruang digital Marcellino siap dibuka.", "SYSTEM READY <b>04 / 04</b>", "IDENTITY SYSTEM READY");
        if (pageLoadComplete) hideLoader(false);
    }

    function renderPixelPortrait(image) {
        if (!loaderCanvas || !image || !image.naturalWidth) {
            showLoaderFallback();
            return;
        }

        const logicalSize = 360;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
        loaderCanvas.width = Math.round(logicalSize * pixelRatio);
        loaderCanvas.height = Math.round(logicalSize * pixelRatio);
        const context = loaderCanvas.getContext("2d", { alpha: true });
        if (!context) {
            showLoaderFallback();
            return;
        }
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const sampleCanvas = document.createElement("canvas");
        sampleCanvas.width = logicalSize;
        sampleCanvas.height = logicalSize;
        const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });
        if (!sampleContext) {
            showLoaderFallback();
            return;
        }

        // Match the round crop used by the portrait area, retaining the supplied source image.
        const sourceSide = Math.min(image.naturalWidth, image.naturalHeight);
        const sourceX = (image.naturalWidth - sourceSide) / 2;
        const sourceY = (image.naturalHeight - sourceSide) / 2;
        sampleContext.drawImage(image, sourceX, sourceY, sourceSide, sourceSide, 0, 0, logicalSize, logicalSize);

        let pixels;
        try {
            pixels = sampleContext.getImageData(0, 0, logicalSize, logicalSize).data;
        } catch (_error) {
            showLoaderFallback();
            return;
        }

        const center = logicalSize / 2;
        const portraitRadius = 148;
        const particles = [];
        const step = window.innerWidth <= 600 ? 7 : 5.5;
        const paletteA = [157, 133, 255];
        const paletteB = [75, 223, 241];
        const paletteC = [231, 239, 255];

        for (let y = 10; y < logicalSize - 10; y += step) {
            for (let x = 10; x < logicalSize - 10; x += step) {
                const dx = x - center;
                const dy = y - center;
                const distance = Math.sqrt((dx * dx) + (dy * dy));
                if (distance > portraitRadius) continue;

                const index = (Math.floor(y) * logicalSize + Math.floor(x)) * 4;
                const red = pixels[index];
                const green = pixels[index + 1];
                const blue = pixels[index + 2];
                const alpha = pixels[index + 3] / 255;
                if (alpha < .10) continue;

                const luminance = (red * .2126) + (green * .7152) + (blue * .0722);
                const seedRaw = Math.sin((x + 11) * 127.1 + (y + 17) * 311.7) * 43758.5453;
                const seed = seedRaw - Math.floor(seedRaw);
                const blend = clamp01((x / logicalSize) * .72 + (1 - y / logicalSize) * .28);
                const accent = paletteA.map((value, i) => value * (1 - blend) + paletteB[i] * blend);
                const imageColor = [red, green, blue];
                const accentMix = .16 + (seed * .18);
                const color = imageColor.map((value, i) => Math.round(value * (1 - accentMix) + accent[i] * accentMix));
                const highlight = luminance > 175 || seed > .94;
                const finalColor = highlight ? color.map((value, i) => Math.round(value * .72 + paletteC[i] * .28)) : color;

                const angle = Math.atan2(dy, dx);
                // Each dot starts outside the portrait and spirals inward to its final photo position.
                const spiralOffset = .82 + (seed - .5) * 1.18;
                const startAngle = angle + spiralOffset;
                const startRadius = 174 + seed * 74;
                const startX = center + Math.cos(startAngle) * startRadius;
                const startY = center + Math.sin(startAngle) * startRadius;

                particles.push({
                    x, y, startX, startY,
                    delay: seed * .24,
                    phase: seed * Math.PI * 2,
                    radius: .72 + (luminance / 255) * 1.25 + seed * .28,
                    opacity: (.55 + (luminance / 255) * .42) * alpha,
                    color: finalColor,
                    streak: seed > .90,
                    glow: seed > .965
                });
            }
        }

        if (!particles.length) {
            showLoaderFallback();
            return;
        }

        const orbitParticles = Array.from({ length: 54 }, (_, index) => ({
            angle: (Math.PI * 2 * index) / 54,
            radius: 157 + ((index % 4) * 4),
            size: index % 7 === 0 ? 1.9 : .9 + ((index % 3) * .35),
            speed: index % 2 === 0 ? 1 : -1,
            alpha: .28 + ((index % 5) * .12)
        }));

        loaderImageReady = true;
        const animationDuration = 1400;
        const animationStart = performance.now();
        loaderAnimationStartAt = animationStart;
        loaderAnimationEndAt = animationStart + animationDuration + 520;
        loaderAnimationDone = false;
        let lastPercent = -1;
        let lastStatus = "";
        const trailGradient = context.createLinearGradient(0, 0, logicalSize, logicalSize);
        trailGradient.addColorStop(0, "rgba(159, 132, 255, .68)");
        trailGradient.addColorStop(1, "rgba(76, 229, 241, .68)");

        function drawFrame(now) {
            if (loaderHidden || !loader || loader.classList.contains("is-hidden")) {
                stopLoaderAnimation();
                return;
            }

            const elapsed = now - animationStart;
            const rawProgress = clamp01(elapsed / animationDuration);
            const time = now * (reduceMotion ? .00055 : .001);
            context.clearRect(0, 0, logicalSize, logicalSize);

            // Atmospheric halo behind the particle portrait.
            const halo = context.createRadialGradient(center, center, 10, center, center, 178);
            halo.addColorStop(0, `rgba(104, 111, 255, ${.095 + Math.sin(time * 2) * .018})`);
            halo.addColorStop(.62, "rgba(54, 190, 226, .045)");
            halo.addColorStop(1, "rgba(54, 190, 226, 0)");
            context.fillStyle = halo;
            context.fillRect(0, 0, logicalSize, logicalSize);

            // Light orbit arcs and small comet points continue to move after the photo is formed.
            context.save();
            context.globalCompositeOperation = "lighter";
            orbitParticles.forEach((particle) => {
                const angle = particle.angle + time * particle.speed * (reduceMotion ? .42 : .92);
                const x = center + Math.cos(angle) * particle.radius;
                const y = center + Math.sin(angle) * particle.radius;
                const tailX = center + Math.cos(angle - particle.speed * .12) * (particle.radius - 9);
                const tailY = center + Math.sin(angle - particle.speed * .12) * (particle.radius - 9);
                context.beginPath();
                context.moveTo(tailX, tailY);
                context.lineTo(x, y);
                context.strokeStyle = `rgba(99, 221, 245, ${particle.alpha * .20})`;
                context.lineWidth = particle.size * .85;
                context.stroke();
                context.beginPath();
                context.arc(x, y, particle.size, 0, Math.PI * 2);
                context.fillStyle = `rgba(166, 229, 255, ${particle.alpha * (.65 + .35 * Math.sin(time * 3 + particle.angle))})`;
                context.shadowBlur = 7;
                context.shadowColor = "rgba(75, 221, 245, .9)";
                context.fill();
            });
            context.restore();

            // Spiral reconstruction: the scattered pixels gather into the actual profile image.
            context.save();
            context.globalCompositeOperation = "lighter";
            const streakStride = 13;
            particles.forEach((particle, index) => {
                const localProgress = clamp01((rawProgress - particle.delay) / (1 - particle.delay * .22));
                const eased = easeOutQuint(localProgress);
                const gather = 1 - eased;
                const swirl = gather * (reduceMotion ? .045 : .105);
                const angle = particle.phase + time * .25;
                const offsetX = Math.cos(angle) * 5.5 * gather;
                const offsetY = Math.sin(angle) * 5.5 * gather;
                const x = particle.startX + (particle.x - particle.startX) * eased + offsetX * swirl;
                const y = particle.startY + (particle.y - particle.startY) * eased + offsetY * swirl;
                const idle = localProgress >= 1 ? 1 : 0;
                const twinkle = idle ? .88 + .12 * Math.sin(time * 2.7 + particle.phase) : .78 + .22 * Math.sin(time * 4 + particle.phase);
                const radius = particle.radius * (.75 + .25 * twinkle);
                const opacity = particle.opacity * Math.min(1, localProgress * 1.8) * (.86 + .14 * twinkle);

                // Draw a limited number of luminous trails during the assembling phase.
                if (particle.streak && localProgress < .88 && localProgress > .06 && index % streakStride === 0) {
                    context.beginPath();
                    context.moveTo(particle.startX, particle.startY);
                    context.lineTo(x, y);
                    context.strokeStyle = trailGradient;
                    context.globalAlpha = .13 * gather;
                    context.lineWidth = .65;
                    context.stroke();
                    context.globalAlpha = 1;
                }

                context.beginPath();
                context.fillStyle = `rgba(${particle.color[0]}, ${particle.color[1]}, ${particle.color[2]}, ${opacity})`;
                context.shadowBlur = particle.glow ? (localProgress > .84 ? 2.2 : 5 * gather) : 0;
                if (particle.glow) context.shadowColor = "rgba(93, 221, 245, .78)";
                context.arc(x, y, radius, 0, Math.PI * 2);
                context.fill();
            });
            context.restore();

            const percent = Math.round(rawProgress * 100);
            if (percent !== lastPercent) {
                lastPercent = percent;
                const phase = percent < 28 ? "01 / 04" : percent < 57 ? "02 / 04" : percent < 86 ? "03 / 04" : "04 / 04";
                const phaseLabels = {
                    "01 / 04": ["Memindai identitas visual...", "SCANNING PROFILE DATA"],
                    "02 / 04": ["Mengumpulkan titik-titik cahaya...", "GATHERING PIXEL PARTICLES"],
                    "03 / 04": ["Menyusun foto dari partikel digital...", "RECONSTRUCTING PORTRAIT"],
                    "04 / 04": ["Menulis tanda tangan digital...", "SIGNATURE SEQUENCE"]
                };
                const messages = phaseLabels[phase];
                setLoaderProgress(percent, messages[0], `BOOT SEQUENCE <b>${phase}</b>`, messages[1]);
            }

            if (rawProgress < 1 || now < loaderAnimationEndAt) {
                loaderAnimationFrame = window.requestAnimationFrame(drawFrame);
            } else {
                if (!loaderAnimationDone) {
                    loaderAnimationDone = true;
                    setLoaderProgress(100, "Selamat datang di portofolio saya.", "SYSTEM READY <b>04 / 04</b>", "IDENTITY SYSTEM ONLINE");
                }
                // Leave a subtle particle shimmer running briefly until the overlay fades away.
                loaderAnimationFrame = window.requestAnimationFrame(drawFrame);
            }
        }

        loaderAnimationFrame = window.requestAnimationFrame(drawFrame);
        if (pageLoadComplete) hideLoader(false);
    }

    function initPixelPortrait() {
        if (!loaderCanvas || loaderHidden) return;
        const portrait = new Image();
        let portraitRendered = false;
        portrait.decoding = "async";
        const handlePortraitReady = () => {
            if (portraitRendered || loaderHidden) return;
            portraitRendered = true;
            renderPixelPortrait(portrait);
        };
        portrait.onload = handlePortraitReady;
        portrait.onerror = () => { if (!loaderHidden) showLoaderFallback(); };
        portrait.src = "foto/foto home.jpeg";
        if (portrait.complete && portrait.naturalWidth > 0) handlePortraitReady();
    }

    function hideLoader(force = false) {
        if (!loader || loaderHidden) return;
        window.clearTimeout(loaderHideTimer);
        if (!force && !loaderImageReady) {
            // Do not dismiss the splash before the local profile image resolves.
            loaderHideTimer = window.setTimeout(() => hideLoader(false), 180);
            return;
        }
        const now = performance.now();
        const elapsed = now - loaderStartedAt;
        const minimumRemaining = Math.max(0, minimumLoaderDuration - elapsed);
        const animationRemaining = loaderAnimationDone || !loaderAnimationEndAt
            ? 0
            : Math.max(0, loaderAnimationEndAt - now + 160);
        const wait = force ? 0 : Math.max(minimumRemaining, animationRemaining);

        loaderHideTimer = window.setTimeout(() => {
            if (loaderHidden) return;
            loaderHidden = true;
            try { sessionStorage.setItem("portfolioIntroSeen", "1"); } catch (_) {}
            stopLoaderAnimation();
            loader.classList.add("is-hidden");
            window.setTimeout(() => { loader.hidden = true; }, 800);
        }, wait);
    }

    // The site stays usable if JavaScript fails; the intro is optional and once per tab.
    if (loader && !reduceMotion && !introSeen && !location.hash) {
        loader.hidden = false;
        initPixelPortrait();
        $("#skipLoader")?.addEventListener("click", () => hideLoader(true));
        pageLoadComplete = true;
        hideLoader(false);
        window.setTimeout(() => hideLoader(true), 3200);
    } else { loaderHidden = true; }

    /* -------------------- TOAST -------------------- */
    function showToast(message) {
        if (!toast) {
            console.info(message);
            return;
        }
        window.clearTimeout(toastTimer);
        toast.textContent = message;
        toast.classList.add("show");
        toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
    }

    /* -------------------- THEME -------------------- */
    function readSavedTheme() {
        try {
            const value = localStorage.getItem("theme");
            return value === "light" || value === "dark" ? value : "dark";
        } catch (_error) {
            return "dark";
        }
    }

    function applyTheme(theme) {
        const nextTheme = theme === "light" ? "light" : "dark";
        const isDark = nextTheme === "dark";
        body.classList.toggle("dark", isDark);
        if (themeButton) {
            themeButton.innerHTML = isDark
                ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
                : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
            themeButton.setAttribute("aria-pressed", String(isDark));
            themeButton.setAttribute("aria-label", isDark ? "Gunakan tema terang" : "Gunakan tema gelap");
            themeButton.setAttribute("title", isDark ? "Gunakan tema terang" : "Gunakan tema gelap");
        }
        try {
            localStorage.setItem("theme", nextTheme);
        } catch (_error) {
            // Theme switching still works for this page when storage is blocked.
        }
        const themeMeta = $('meta[name="theme-color"]');
        if (themeMeta) themeMeta.content = isDark ? "#080E1C" : "#F5F7FB";
    }

    applyTheme(readSavedTheme());
    // Use simple readable labels if Font Awesome is blocked or offline.
    if (document.fonts?.load) {
        Promise.all([document.fonts.load('900 16px "Font Awesome 6 Free"'), document.fonts.load('400 16px "Font Awesome 6 Brands"')]).then(results => {
            if (results.every(fonts => fonts.length > 0)) body.classList.remove("icons-offline");
        }).catch(() => {});
    }
    themeButton?.addEventListener("click", () => {
        applyTheme(body.classList.contains("dark") ? "light" : "dark");
    });

    /* -------------------- MOBILE NAVIGATION -------------------- */
    function closeMobileMenu() {
        if (!navMenu || !menuButton) return;
        navMenu.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Buka menu");
        const icon = $("i", menuButton);
        if (icon) icon.className = "fa-solid fa-bars";
    }

    menuButton?.addEventListener("click", () => {
        if (!navMenu) return;
        const opened = navMenu.classList.toggle("active");
        menuButton.setAttribute("aria-expanded", String(opened));
        menuButton.setAttribute("aria-label", opened ? "Tutup menu" : "Buka menu");
        const icon = $("i", menuButton);
        if (icon) icon.className = opened ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });

    document.addEventListener("click", event => {
        if (!navMenu || !menuButton || !navMenu.classList.contains("active")) return;
        const target = event.target;
        if (!(target instanceof Node)) return;
        if (!navMenu.contains(target) && !menuButton.contains(target)) closeMobileMenu();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeMobileMenu();
    }, { passive: true });

    /* -------------------- THROTTLED SCROLL UI -------------------- */
    function setActiveNav(sectionId) {
        navLinks.forEach(link => {
            const active = link.getAttribute("href") === `#${sectionId}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    }

    function updateScrollUI() {
        navigationFrame = 0;
        const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const percentage = maxScroll > 0 ? Math.min(100, Math.max(0, scrollY / maxScroll * 100)) : 0;

        if (progressBar) progressBar.style.width = `${percentage}%`;
        if (header) header.classList.toggle("scrolled", scrollY > 24);
        if (topButton) topButton.style.display = scrollY > 520 ? "inline-flex" : "none";

        if (pageSections.length) {
            const marker = (header?.getBoundingClientRect().height || 0) + 110;
            let current = pageSections[0];
            for (const section of pageSections) {
                if (section.getBoundingClientRect().top <= marker) current = section;
            }
            if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
                current = pageSections[pageSections.length - 1];
            }
            const lockedTarget = navigationTargetId ? document.getElementById(navigationTargetId) : null;
            if (lockedTarget) {
                const targetTop = lockedTarget.getBoundingClientRect().top;
                const desiredTop = (header?.getBoundingClientRect().height || 0) + 6;
                setActiveNav(navigationTargetId);
                pageSections.forEach(section => section.classList.toggle("section-active", section === lockedTarget));
                if (Math.abs(targetTop - desiredTop) <= 28) clearNavigationLock();
            } else {
                setActiveNav(current.id);
                pageSections.forEach(section => section.classList.toggle("section-active", section === current));
            }
        }
    }

    function requestScrollUI() {
        if (navigationFrame) return;
        navigationFrame = window.requestAnimationFrame(updateScrollUI);
    }

    window.addEventListener("scroll", requestScrollUI, { passive: true });
    window.addEventListener("resize", requestScrollUI, { passive: true });
    window.addEventListener("load", requestScrollUI, { once: true });

    function clearNavigationLock() {
        navigationTargetId = null;
        if (navigationTimer) window.clearTimeout(navigationTimer);
        navigationTimer = 0;
    }

    function scrollToSection(id) {
        const target = document.getElementById(id);
        if (!target) return false;
        closeMobileMenu();
        const offset = header?.getBoundingClientRect().height || 0;
        const top = window.scrollY + target.getBoundingClientRect().top - offset - 6;
        clearNavigationLock();
        navigationTargetId = id;
        setActiveNav(id);
        window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
        if (reduceMotion) {
            clearNavigationLock();
        } else {
            // Fallback for browsers that do not fire scrollend consistently.
            navigationTimer = window.setTimeout(() => {
                clearNavigationLock();
                requestScrollUI();
            }, 1900);
        }
        return true;
    }

    $$('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const href = link.getAttribute("href");
            if (!href || href === "#") {
                event.preventDefault();
                return;
            }
            const targetId = href.slice(1);
            if (!document.getElementById(targetId)) return;
            event.preventDefault();
            if (scrollToSection(targetId) && location.hash !== href) {
                try { history.pushState(null, "", href); } catch (_) {}
            }
            if (link.classList.contains("skip-link")) { document.getElementById(targetId)?.setAttribute("tabindex", "-1"); document.getElementById(targetId)?.focus({preventScroll:true}); }
        });
    });

    topButton?.addEventListener("click", () => {
        clearNavigationLock();
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        setActiveNav("home");
        try { history.replaceState(null, "", location.pathname + location.search); } catch (_) {}
    });

    /* -------------------- HERO ROLE LABEL -------------------- */
    // A stable role label avoids an always-running timer and keeps the page responsive.
    const typingElement = $("#typing");
    if (typingElement) typingElement.textContent = "Frontend Developer";

    /* -------------------- PROJECT SEARCH + FILTER -------------------- */
    function normalizeText(value) {
        return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    }

    function filterProjects() {
        let visibleCount = 0;
        projectCards.forEach((card, position) => {
            const button = $(".project-btn", card);
            const slug = button?.dataset.projectSlug || "";
            const dataIndex = Number(button?.dataset.index ?? card.dataset.index ?? position);
            const data = projectData.find(project => project.slug === slug) || projectData.find(project => Number(project.index) === dataIndex);
            const category = card.dataset.category || data?.category || "all";
            const title = $("h3", card)?.textContent || "";
            const description = $("p", card)?.textContent || "";
            const tags = Array.isArray(data?.tags) ? data.tags.join(" ") : "";
            const matchingCategory = activeProjectFilter === "all" || category === activeProjectFilter;
            const matchingText = normalizeText(`${title} ${description} ${tags}`).includes(activeProjectSearch);
            const visible = matchingCategory && matchingText;
            card.hidden = !visible;
            if (visible) visibleCount += 1;
        });
        if (projectEmpty) projectEmpty.hidden = visibleCount !== 0;
        if (projectGrid) projectGrid.classList.toggle("project-grid-empty", visibleCount === 0);
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            activeProjectFilter = button.dataset.filter || "all";
            filterButtons.forEach(item => {
                const active = item === button;
                item.classList.toggle("active", active);
                item.setAttribute("aria-pressed", String(active));
            });
            filterProjects();
        });
    });

    projectSearch?.addEventListener("input", () => {
        activeProjectSearch = normalizeText(projectSearch.value);
        filterProjects();
    });

    /* Route project cards to their live website when configured. Otherwise use the local detail page. */
    function resolveProjectUrl(project) {
        const candidate = String(project?.url || "").trim();
        if (!candidate || candidate === "#") return "";
        try {
            const parsed = new URL(candidate, window.location.href);
            if (!["http:", "https:", "file:"].includes(parsed.protocol)) return "";
            return candidate;
        } catch (_error) {
            return "";
        }
    }

    projectCards.forEach((card, position) => {
        const detailLink = $(".project-btn", card);
        if (!detailLink) return;
        const slug = detailLink.dataset.projectSlug || "";
        const index = Number(detailLink.dataset.index ?? card.dataset.index ?? position);
        const project = projectData.find(item => item.slug === slug) || projectData.find(item => Number(item.index) === index);
        if (!project) {
            detailLink.href = `project-detail.html?project=${encodeURIComponent(slug)}`;
            return;
        }

        const liveUrl = resolveProjectUrl(project);
        const isBmi = project.slug === "bmi-health-tracker";
        if (liveUrl && !isBmi) {
            detailLink.href = liveUrl;
            detailLink.removeAttribute("data-local-detail");
            try {
                const parsed = new URL(liveUrl, window.location.href);
                const external = parsed.origin !== window.location.origin;
                if (external) {
                    detailLink.target = "_blank";
                    detailLink.rel = "noopener noreferrer";
                } else {
                    detailLink.removeAttribute("target");
                }
            } catch (_error) {
                detailLink.removeAttribute("target");
            }
            detailLink.setAttribute("aria-label", `Buka website ${project.title}`);
        } else {
            detailLink.href = `project-detail.html?project=${encodeURIComponent(project.slug)}`;
            detailLink.dataset.localDetail = "true";
            detailLink.removeAttribute("target");
            detailLink.setAttribute("aria-label", isBmi ? "Lihat detail dan barcode BMI Health Tracker" : `Lihat detail ${project.title}`);
        }

        card.addEventListener("click", event => {
            if (event.target instanceof Element && event.target.closest("a, button, input, label")) return;
            if (detailLink.href && !window.getSelection()?.toString()) detailLink.click();
        });
    });
    filterProjects();

    /* -------------------- SHARED DETAIL POPUP -------------------- */
    const pdfAPI = window.PortfolioPDF;
    const pdfStage = $("#pdfStage"), pdfPaper = $("#pdfPaper"), pdfStatus = $("#pdfStatus");
    const pdfPage = $("#pdfPage"), pdfPrev = $("#pdfPrev"), pdfNext = $("#pdfNext");
    const pdfMinus = $("#pdfMinus"), pdfPlus = $("#pdfPlus"), pdfFit = $("#pdfFit"), pdfDownload = $("#pdfDownload");
    let reader = null;
    function readerMessage(message, busy = false) {
        pdfStatus.textContent = message;
        pdfStatus.classList.toggle("is-busy", busy);
        pdfStatus.hidden = !message;
    }
    function updateReaderControls(state) {
        const ready = Boolean(state?.pdf);
        pdfPage.textContent = ready ? `${state.page} / ${state.pdf.numPages}` : "— / —";
        pdfPrev.disabled = !ready || state.page <= 1;
        pdfNext.disabled = !ready || state.page >= state.pdf.numPages;
        pdfMinus.disabled = !ready || state.zoom <= .75;
        pdfPlus.disabled = !ready || state.zoom >= 3;
        pdfFit.disabled = !ready;
        pdfFit.textContent = ready && state.zoom !== 1 ? `${Math.round(state.zoom * 100)}%` : "Fit";
    }
    function resetReader() {
        const old = reader;
        reader = null;
        old?.controller.abort();
        old?.renderTask?.cancel();
        old?.pdf?.destroy().catch(() => {});
        if (pdfPaper) { pdfPaper.replaceChildren(); pdfPaper.hidden = true; }
        if (pdfStage) { pdfStage.scrollTop = 0; pdfStage.scrollLeft = 0; }
        if (pdfStatus) readerMessage("");
        if (popupPdf) popupPdf.hidden = true;
        for (const link of [popupPdfOpen, pdfDownload]) {
            if (link) { link.hidden = true; link.removeAttribute("href"); }
        }
        if (pdfPage) updateReaderControls(null);
    }
    async function drawReader(state, resetScroll = true) {
        if (reader !== state || !state.pdf) return;
        const revision = ++state.revision;
        state.renderTask?.cancel();
        pdfPaper.hidden = true;
        readerMessage("Merender halaman…", true);
        updateReaderControls(state);
        try {
            const page = await state.pdf.getPage(state.page);
            if (reader !== state || state.revision !== revision) return;
            const base = page.getViewport({ scale: 1 });
            const availableWidth = Math.max(120, pdfStage.clientWidth - 32);
            const availableHeight = Math.max(120, pdfStage.clientHeight - 32);
            const fitWidth = Math.min(availableWidth, availableHeight * base.width / base.height);
            const {canvas, task} = pdfAPI.render(page, Math.max(1, fitWidth * state.zoom));
            state.renderTask = task;
            await pdfAPI.deadline(task.promise, 15000, "PDF_RENDER_TIMEOUT");
            if (reader !== state || state.revision !== revision) return;
            canvas.setAttribute("role", "img");
            canvas.setAttribute("aria-label", `Halaman ${state.page} dari ${state.pdf.numPages}`);
            pdfPaper.replaceChildren(canvas);
            pdfPaper.hidden = false;
            readerMessage("");
            if (resetScroll) { pdfStage.scrollTop = 0; pdfStage.scrollLeft = 0; }
        } catch (error) {
            if (reader !== state || state.revision !== revision) return;
            state.renderTask?.cancel();
            pdfPaper.hidden = true;
            readerMessage("Halaman tidak dapat dirender. Buka atau unduh PDF asli melalui tombol di atas.");
        }
    }
    async function showPdf(data) {
        const state = {controller: new AbortController(), pdf: null, page: 1, zoom: 1, revision: 0};
        reader = state;
        popupPdf.hidden = false;
        readerMessage("Memeriksa dokumen PDF…", true);
        let file;
        try {
            file = await pdfAPI.findFile(data.document, state.controller.signal);
            if (reader !== state) return;
            for (const link of [popupPdfOpen, pdfDownload]) { link.href = file.url; link.hidden = false; }
            readerMessage("Menyiapkan pembaca PDF…", true);
            const pdf = await pdfAPI.open(file, state.controller.signal);
            if (reader !== state) { await pdf.destroy(); return; }
            state.pdf = pdf;
            await drawReader(state);
        } catch (error) {
            if (reader !== state) return;
            readerMessage(file ? "Pratinjau tidak dapat dibuka. Gunakan Buka PDF atau Unduh untuk membaca dokumen asli." : (location.protocol === "file:" ? "Jalankan portofolio melalui Live Server agar PDF lokal dapat dibaca." : `PDF tidak ditemukan atau bukan dokumen valid. Periksa nama berkas: ${data.document}`));
        }
    }
    function changeReader(pageDelta = 0, zoomDelta = 0, fit = false) {
        const state = reader;
        if (!state?.pdf) return;
        state.page = Math.min(state.pdf.numPages, Math.max(1, state.page + pageDelta));
        state.zoom = fit ? 1 : Math.min(3, Math.max(.75, state.zoom + zoomDelta));
        drawReader(state);
    }
    pdfPrev?.addEventListener("click", () => changeReader(-1));
    pdfNext?.addEventListener("click", () => changeReader(1));
    pdfMinus?.addEventListener("click", () => changeReader(0, -.25));
    pdfPlus?.addEventListener("click", () => changeReader(0, .25));
    pdfFit?.addEventListener("click", () => changeReader(0, 0, true));
    let resizeReaderTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeReaderTimer);
        resizeReaderTimer = setTimeout(() => { if (reader?.pdf) drawReader(reader, false); }, 180);
    });

    function setPopupFallback(data, message) {
        if (popupImage) {
            popupImage.hidden = true;
            popupImage.removeAttribute("src");
        }
        resetReader();
        if (popupImageFallback) popupImageFallback.hidden = false;
        if (popupFallbackTitle) popupFallbackTitle.textContent = data.fallbackTitle || "Pratinjau dokumen belum tersedia";
        if (popupFallbackText) popupFallbackText.textContent = message || data.fallbackText || "Tambahkan foto/scan asli pada folder aset agar tampil di bagian ini.";
    }

    function openPopup(data) {
        if (!popup || !data) return;
        if (!popup.classList.contains("active")) previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        activePopupData = data;

        if (popupTitle) popupTitle.textContent = data.title || "Detail";
        if (popupDescription) popupDescription.textContent = data.description || "Belum ada deskripsi.";
        if (popupTags) {
            popupTags.replaceChildren();
            (Array.isArray(data.tags) ? data.tags : []).forEach(label => {
                const tag = document.createElement("span");
                tag.className = "popup-tag";
                tag.textContent = String(label);
                popupTags.appendChild(tag);
            });
        }

        // Reset the two preview types before opening a different record.
        if (popupImage) {
            popupImage.hidden = true;
            popupImage.onload = null;
            popupImage.onerror = null;
            popupImage.removeAttribute("src");
        }
        resetReader();

        popup.classList.toggle("popup--document", Boolean(data.document));
        closeMobileMenu();
        popup.classList.add("active");
        popup.setAttribute("aria-hidden", "false");
        body.classList.add("popup-open");
        $(".popup-content", popup).scrollTop = 0;
        if (data.document && popupPdf && pdfAPI) {
            if (popupImageFallback) popupImageFallback.hidden = true;
            showPdf(data);
        } else if (data.document) {
            setPopupFallback(data, "Pembaca PDF tidak tersedia. Muat ulang halaman atau periksa file pdf-viewer.js.");
        } else if (data.image && popupImage) {
            if (popupImageFallback) popupImageFallback.hidden = true;
            popupImage.onload = () => {
                if (activePopupData !== data) return;
                popupImage.hidden = false;
                if (popupImageFallback) popupImageFallback.hidden = true;
            };
            popupImage.onerror = () => {
                if (activePopupData !== data) return;
                setPopupFallback(data);
            };
            popupImage.alt = `${data.title || "Dokumen"} — pratinjau`;
            popupImage.src = data.image;
            if (popupImage.complete && popupImage.naturalWidth > 0) {
                popupImage.hidden = false;
                if (popupImageFallback) popupImageFallback.hidden = true;
            } else if (popupImage.complete && popupImage.naturalWidth === 0) {
                setPopupFallback(data);
            }
        } else {
            setPopupFallback(data);
        }

        closePopupButton?.focus({ preventScroll: true });
    }

    function closePopup() {
        if (!popup) return;
        popup.classList.remove("active", "popup--document");
        popup.setAttribute("aria-hidden", "true");
        body.classList.remove("popup-open");
        activePopupData = null;
        if (popupImage) {
            popupImage.onload = null;
            popupImage.onerror = null;
            popupImage.hidden = true;
            popupImage.removeAttribute("src");
        }
        resetReader();
        if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
        previousFocus = null;
    }

    closePopupButton?.addEventListener("click", closePopup);
    popup?.addEventListener("click", event => {
        if (event.target === popup) closePopup();
    });
    document.addEventListener("keydown", event => {
        const popupIsOpen = Boolean(popup?.classList.contains("active"));
        if (event.key === "Escape") {
            if (!loaderHidden) { hideLoader(true); return; }
            if (popupIsOpen) closePopup();
            else if (navMenu?.classList.contains("active")) {
                closeMobileMenu();
                menuButton?.focus({ preventScroll: true });
            }
            return;
        }
        if (event.key === "Tab" && popupIsOpen && popup) {
            const focusable = Array.from(popup.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
                .filter(element => !element.hidden && element.getClientRects().length > 0);
            if (!focusable.length) {
                event.preventDefault();
                popup.focus?.({ preventScroll: true });
                return;
            }
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && (document.activeElement === first || !popup.contains(document.activeElement))) {
                event.preventDefault();
                last.focus({ preventScroll: true });
            } else if (!event.shiftKey && (document.activeElement === last || !popup.contains(document.activeElement))) {
                event.preventDefault();
                first.focus({ preventScroll: true });
            }
        }
    });

    const educationDetails = [
        {
            title: "SMK Krian Sidoarjo",
            image: "foto/smk.jpg",
            tags: ["2024–2027", "Rekayasa Perangkat Lunak"],
            description: "Saya menempuh pendidikan di SMK Krian Sidoarjo pada jurusan Rekayasa Perangkat Lunak. Saya mempelajari pemrograman, pengembangan website, basis data, dan teknologi digital.",
            fallbackTitle: "Foto dokumentasi sekolah belum tersedia",
            fallbackText: "Tambahkan foto sekolah di foto/smk.jpg untuk menampilkannya pada jendela ini."
        },
        {
            title: "SMP Negeri 1 Prambon",
            image: "foto/smp.jpg",
            tags: ["2021–2024"],
            description: "Di SMP Negeri 1 Prambon, saya mulai mengembangkan minat belajar dan ketertarikan pada komputer serta teknologi.",
            fallbackTitle: "Foto dokumentasi sekolah belum tersedia",
            fallbackText: "Tambahkan foto sekolah di foto/smp.jpg untuk menampilkannya pada jendela ini."
        },
        {
            title: "SD Negeri Kedung Wonokerto",
            image: "foto/sd.jpeg",
            tags: ["2015–2021"],
            description: "Pendidikan dasar menjadi awal perjalanan belajar dan mengembangkan pengetahuan yang terus berlanjut.",
            fallbackTitle: "Foto dokumentasi sekolah belum tersedia",
            fallbackText: "Tambahkan foto sekolah di foto/sd.jpeg untuk menampilkannya pada jendela ini."
        }
    ];

    $$(".timeline-item[data-education]").forEach(item => {
        const openEducation = () => {
            const detail = educationDetails[Number(item.dataset.education)];
            if (detail) openPopup(detail);
        };
        item.addEventListener("click", openEducation);
        item.addEventListener("keydown", event => {
            if (event.target !== item) return;
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openEducation();
            }
        });
    });

    const experienceDetail = {
        title: "PT CNC Disain Nusantara",
        image: "foto/cnc.png",
        tags: ["Praktik Kerja Lapangan", "Web Development", "Motor Servo", "Graphic Design", "Simulator CNC"],
        description: "PT CNC Disain Nusantara bergerak di bidang Motion Control dan Industrial Automation serta merupakan Authorized Solution Partner Siemens.\n\nSelama PKL, saya memperoleh pengalaman dalam service motor servo, pengembangan Web Report Before & After Service, pembuatan desain grafis, serta perakitan simulator CNC. Pengalaman tersebut membantu meningkatkan kemampuan teknis, pemrograman, kerja sama tim, dan pemecahan masalah.",
        fallbackTitle: "Foto dokumentasi PKL belum tersedia",
        fallbackText: "Tambahkan foto dokumentasi PKL di foto/cnc.png untuk menampilkannya pada jendela ini."
    };

    const experienceCard = $("#experienceCard");
    const experienceDetailButton = $("#experienceDetailBtn");
    experienceCard?.addEventListener("click", event => {
        if (event.target instanceof Element && event.target.closest("button")) return;
        openPopup(experienceDetail);
    });
    experienceCard?.addEventListener("keydown", event => {
        if (event.target !== experienceCard) return;
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPopup(experienceDetail);
        }
    });
    experienceDetailButton?.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        openPopup(experienceDetail);
    });

    /* -------------------- CERTIFICATE DETAILS -------------------- */
    // Existing first three portfolio entries are retained. New PDF records use the exact filenames supplied by the user.
    const certificateDetails = [
        {
            title: "Sertifikat Praktik Kerja Lapangan",
            image: "sertifikat/sertifikat-pkl.jpeg",
            tags: ["PKL", "PT CNC Disain Nusantara", "Pengalaman industri"],
            description: "Kegiatan Praktik Kerja Lapangan di PT CNC Disain Nusantara (Surabaya Office). Pengalaman ini membantu saya mengenal lingkungan kerja dan menerapkan kemampuan teknis secara langsung.",
            fallbackTitle: "Foto sertifikat PKL belum dilampirkan",
            fallbackText: "Simpan foto/scan asli dengan nama sertifikat-pkl.jpg di folder sertifikat/ agar dokumennya dapat dilihat di sini."
        },
        {
            title: "Kunjungan Industri",
            image: "sertifikat/kunjungan-industri.jpeg",
            tags: ["Kunjungan industri", "Garudafood", "Aice"],
            description: "Dokumentasi pengalaman kunjungan industri ke PT Garudafood Putra Putri Jaya, Tbk dan PT Aice Ice Cream Jatim Industry untuk mengenal lingkungan kerja dan proses industri.",
            fallbackTitle: "Dokumentasi kunjungan industri belum dilampirkan",
            fallbackText: "Simpan foto/scan dokumen dengan nama kunjungan-industri.jpg di folder sertifikat/ untuk menampilkannya di sini."
        },
        {
            title: "Jujitsu PORKAB — Juara 3",
            image: "sertifikat/jujitsu-porkab.jpeg",
            tags: ["Jujitsu", "PORKAB", "Juara 3"],
            description: "Pencapaian olahraga Jujitsu di PORKAB. Prestasi ini menjadi pengingat akan pentingnya disiplin, latihan, konsistensi, dan semangat untuk terus berkembang.",
            fallbackTitle: "Foto sertifikat/penghargaan belum dilampirkan",
            fallbackText: "Simpan foto/scan asli dengan nama jujitsu-porkab.jpg di folder sertifikat/ agar dokumennya dapat dilihat di sini."
        }
    ];

    // 25 named PDF files supplied by the user. Their exact course topics are not inferred from filenames.
    const suppliedCertificateFiles = [
        {
            "title": "Perencanaan Strategis di Era AI",
            "document": "sertifikat/Perencanaan Strategis di Era AI.pdf",
            "tags": [
                "Perencanaan Strategis",
                "AI"
            ],
            "description": "Perencanaan Strategis di Era AI membahas cara menyusun strategi, menentukan tujuan, dan mengambil keputusan dengan memanfaatkan teknologi kecerdasan buatan (AI) untuk menghadapi perubahan serta tantangan di dunia digital.",
            "issuer": "HP life",
            "issuerDetail": "Perlu diverifikasi dari PDF",
            "status": "DOKUMEN PDF",
            "category": "STRATEGY / AI",
            "artCaption": "STRATEGIC AI",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Learning Portal ID-Networkers",
            "document": "sertifikat/Sertifikat · Learning Portal ID-Networkers.pdf",
            "tags": [
                "ID-Networkers",
                "Learning Portal"
            ],
            "description": "Jaringan Dasar merupakan materi yang mempelajari konsep dasar komunikasi antarperangkat komputer, meliputi jenis jaringan, topologi, perangkat jaringan, pengalamatan IP, serta cara membangun dan mengelola jaringan komputer.",
            "issuer": "ID-Networkers",
            "issuerDetail": "Learning Portal",
            "status": "DOKUMEN PDF",
            "category": "LEARNING",
            "artCaption": "ID-NETWORKERS",
            "icon": "fa-file-pdf"
        },
        {
            "title": "BELAJAR DASAR MANAGEMENT PROYEK - DICODING",
            "document": "sertifikat/sertifikat_course_570_6046911_271026122226.pdf",
            "tags": [
                "Sertifikat Course",
                "DICODING"
            ],
            "description": "Belajar Dasar Manajemen Proyek dari Dicoding merupakan materi yang membahas proses perencanaan, pengorganisasian, pelaksanaan, dan pengelolaan proyek agar berjalan secara terstruktur, efektif, serta mencapai tujuan yang telah ditetapkan.",
            "issuer": "DICODING",
            "issuerDetail": "Periksa isi dokumen",
            "status": "DOKUMEN PDF",
            "category": "COURSE",
            "artCaption": "COURSE CERTIFICATE",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Lifelong Professional Skills — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 22_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Lifelong Professional Skills"
            ],
            "description": "Lifelong Professional Skills – IBM merupakan materi yang mengembangkan keterampilan profesional, seperti komunikasi, kolaborasi, pemecahan masalah, dan kemampuan beradaptasi untuk mendukung perkembangan karier di dunia kerja.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Accepting the Lifelong Professional Skills Digital Credential — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 21_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Accepting the Lifelong Professional Skills Digital Credential"
            ],
            "description": "Accepting the Lifelong Professional Skills Digital Credential merupakan proses penerimaan sertifikat digital dari IBM sebagai bukti pencapaian dan penguasaan keterampilan profesional yang telah dipelajari.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Problem Solving and Critical Thinking — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 20_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Problem Solving and Critical Thinking"
            ],
            "description": "Problem Solving and Critical Thinking merupakan materi yang mempelajari kemampuan menganalisis masalah, berpikir logis, mengevaluasi informasi, serta menemukan solusi yang tepat dan efektif dalam berbagai situasi.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Agile Ways of Working — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 19_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Agile Ways of Working"
            ],
            "description": "Agile Ways of Working merupakan materi yang membahas metode kerja fleksibel dan kolaboratif, dengan fokus pada kemampuan beradaptasi, kerja sama tim, serta pengembangan pekerjaan secara bertahap dan efektif.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Interpersonal and Workplace Communication — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 18_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Interpersonal and Workplace Communication"
            ],
            "description": "Interpersonal and Workplace Communication merupakan materi yang membahas keterampilan berkomunikasi secara efektif, membangun hubungan profesional, menyampaikan ide, serta bekerja sama dengan baik di lingkungan kerja.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Collaboration and Team Dynamics — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 17_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Collaboration and Team Dynamics"
            ],
            "description": "Collaboration and Team Dynamics merupakan materi yang membahas kerja sama tim, pembagian tanggung jawab, membangun hubungan yang baik, serta meningkatkan koordinasi untuk mencapai tujuan bersama.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Effective Presentation and Communication — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 16_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Effective Presentation and Communication"
            ],
            "description": "Effective Presentation and Communication merupakan materi yang membahas teknik menyampaikan informasi dan ide secara jelas, menarik, serta percaya diri melalui presentasi dan komunikasi yang efektif.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Fundamentals — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 15_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Fundamentals"
            ],
            "description": "AI Fundamentals merupakan materi yang membahas dasar-dasar kecerdasan buatan (AI), cara kerjanya, jenis teknologi AI, serta penerapannya dalam kehidupan sehari-hari dan dunia kerja.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Your Future in AI — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 14_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Your Future in AI"
            ],
            "description": "Your Future in AI merupakan materi yang membahas peluang karier di bidang kecerdasan buatan, keterampilan yang dibutuhkan, serta perkembangan teknologi AI dalam dunia kerja dan masa depan.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Agents — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 13_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Agents"
            ],
            "description": "AI Agents merupakan materi yang membahas sistem kecerdasan buatan yang mampu menjalankan tugas secara mandiri, memahami instruksi, mengambil keputusan, dan menyelesaikan pekerjaan dengan bantuan teknologi AI.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Computer Vision — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 12_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Computer Vision"
            ],
            "description": "Computer Vision merupakan materi yang membahas teknologi AI yang memungkinkan komputer mengenali, menganalisis, dan memahami gambar maupun video untuk melakukan berbagai tugas secara otomatis.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Natural and Artificial Language Processing — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 11_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Natural and Artificial Language Processing"
            ],
            "description": "Natural and Artificial Language Processing merupakan materi yang membahas cara komputer memahami, mengolah, dan menghasilkan bahasa manusia melalui teknologi AI untuk mendukung komunikasi antara manusia dan mesin.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI in the Real World — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 10_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI in the Real World"
            ],
            "description": "AI in the Real World merupakan materi yang membahas penerapan kecerdasan buatan (AI) dalam kehidupan sehari-hari, industri, pendidikan, kesehatan, dan berbagai bidang untuk membantu menyelesaikan pekerjaan secara lebih efektif dan efisien.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Fundamentals Glossary — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 9_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Fundamentals Glossary"
            ],
            "description": "AI Fundamentals Glossary merupakan materi yang berisi kumpulan istilah dan definisi penting dalam kecerdasan buatan (AI) untuk membantu memahami konsep, teknologi, serta istilah dasar AI.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Introduction to Generative AI — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 8_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Introduction to Generative AI"
            ],
            "description": "Introduction to Generative AI merupakan materi pengenalan teknologi AI generatif yang mampu menghasilkan konten baru seperti teks, gambar, audio, dan video berdasarkan instruksi atau perintah pengguna.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Literacy — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 7_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Literacy"
            ],
            "description": "AI Literacy merupakan materi yang membahas pemahaman dasar tentang kecerdasan buatan (AI), cara menggunakannya secara tepat, mengenali manfaat dan risikonya, serta memahami pengaruh AI dalam kehidupan sehari-hari.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Interacting with AI — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 6_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Interacting with AI"
            ],
            "description": "Interacting with AI merupakan materi yang membahas cara berinteraksi dengan teknologi kecerdasan buatan melalui pemberian instruksi, pertanyaan, dan perintah untuk memperoleh informasi serta menghasilkan solusi sesuai kebutuhan.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Exploring Artificial Intelligence — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 5_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Exploring Artificial Intelligence"
            ],
            "description": "Exploring Artificial Intelligence merupakan materi yang membahas berbagai teknologi, konsep, dan kemampuan kecerdasan buatan (AI), serta bagaimana AI diterapkan untuk membantu menyelesaikan berbagai permasalahan.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "How IBM Bob and AI Tools Are Changing the Way Solutions Are Built — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 4_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "How IBM Bob and AI Tools Are Changing the Way Solutions Are Built"
            ],
            "description": "How IBM Bob and AI Tools Are Changing the Way Solutions Are Built merupakan materi yang membahas pemanfaatan IBM Bob dan teknologi AI untuk membantu pengembangan perangkat lunak, menganalisis masalah kode, memperbaiki kesalahan, serta membangun solusi secara lebih efektif.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Ethics — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 3_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Ethics"
            ],
            "description": "AI Ethics merupakan materi yang membahas prinsip dan tanggung jawab dalam penggunaan kecerdasan buatan (AI), termasuk keadilan, privasi, keamanan, transparansi, serta pencegahan penyalahgunaan teknologi AI.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Mastering the Art of Prompting — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 2_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Mastering the Art of Prompting"
            ],
            "description": "Mastering the Art of Prompting merupakan materi yang membahas teknik menyusun instruksi atau prompt yang efektif agar AI dapat memahami perintah dan menghasilkan jawaban sesuai kebutuhan pengguna.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Sertifikat Ujian STS – Ulangan",
            "document": "sertifikat/ujian sts.pdf",
            "tags": [
                "SMK KRIAN 1",
                "UJIAN TENGAH SEMESTER",
                "Sertifikat Ujian STS"
            ],
            "description": "Sertifikat Ujian STS merupakan bukti telah mengikuti dan menyelesaikan evaluasi pembelajaran untuk mengukur pemahaman serta penguasaan materi yang telah dipelajari selama kegiatan belajar.",
            "issuer": "UJIAN STS",
            "issuerDetail": "Program SMK KRIAN 1",
            "status": "DOKUMEN PDF",
            "category": "SEKOLAH",
            "artCaption": "CERTIFICATE SMK KRIAN 1",
            "icon": "fa-file-pdf"
        }
    ];

    certificateDetails.push(...suppliedCertificateFiles);

    // Keep 30 total entries: 3 existing records + 25 supplied PDFs + 2 reserved slots.
    for (let number = certificateDetails.length + 1; number <= 30; number += 1) {
        const paddedNumber = String(number).padStart(2, "0");
        certificateDetails.push({
            title: `Kursus Bahasa Korea — SMK KRIAN 1`,
            document: "sertifikat/kursus bahasa korea.pdf",
            tags: ["SMK KRIAN 1", 
                   "Languague Korea",
                   "Kursus Bahasa Korea"
            ],
            description: "Kursus Bahasa Korea merupakan program pembelajaran yang mempelajari dasar-dasar bahasa Korea, mulai dari pengenalan huruf Hangul, kosakata, tata bahasa, hingga percakapan sederhana untuk meningkatkan kemampuan berkomunikasi.",
            fallbackTitle: `Dokumen sertifikat ${paddedNumber} belum tersedia`,
            fallbackText: "Tambahkan nama file dan detail sertifikat yang benar setelah dokumen tersedia.",
            issuer: "UJIAN STS",
            issuerDetail: "Program SMK KRIAN 1",
            status: "DOKUMEN PDF",
            category: "CREDENTIAL",
            artCaption: "CERTIFICATE SMK KRIAN 1",
            icon: "fa-certificate",
            isPlaceholder: true
        });
    }

    const certificateContainer = $(".certificate-container");

    /* Certificate previews: one shared observer and a two-job render queue. */
    const previewQueue = [];
    let previewRunning = 0;
    function pumpPreviews() {
        while (previewRunning < 2 && previewQueue.length) {
            previewRunning++;
            Promise.resolve().then(previewQueue.shift()).catch(() => {}).finally(() => { previewRunning--; pumpPreviews(); });
        }
    }
    function loadPreviewImage(path) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            const timer = setTimeout(() => { image.onload = image.onerror = null; image.removeAttribute("src"); reject(new Error("IMAGE_TIMEOUT")); }, 5000);
            image.onload = () => { clearTimeout(timer); resolve(image); };
            image.onerror = () => { clearTimeout(timer); reject(new Error("IMAGE_MISSING")); };
            image.src = pdfAPI ? pdfAPI.assetUrl(path) : path;
        });
    }
    function previewState(art, preview, message, state) {
        art.classList.remove("certificate-art--preview-pending", "certificate-art--preview", "certificate-art--preview-missing");
        art.classList.add(`certificate-art--preview-${state}`);
        const label = document.createElement("span");
        label.className = "certificate-preview-message";
        label.textContent = message;
        preview.replaceChildren(label);
    }
    async function mountCertificatePreview(art, data) {
        const preview = document.createElement("div");
        preview.className = "certificate-preview-media";
        art.append(preview);
        previewState(art, preview, "Memuat pratinjau…", "pending");
        function show(media) {
            media.className = "certificate-preview-image";
            if (media instanceof HTMLImageElement) media.alt = `${data.title} — pratinjau`;
            preview.replaceChildren(media);
            art.classList.remove("certificate-art--preview-pending", "certificate-art--preview-missing");
            art.classList.add("certificate-art--preview");
        }
        const candidates = [...new Set([data.thumbnail, data.document?.replace(/\.pdf$/i, ".png"), data.image].filter(Boolean))];
        for (const path of candidates) {
            try { show(await loadPreviewImage(path)); return; } catch (_) { /* try next */ }
        }
        let pdf, file, task;
        try {
            if (data.document && pdfAPI) {
                file = await pdfAPI.findFile(data.document);
                pdf = await pdfAPI.open(file);
                const page = await pdf.getPage(1);
                const base = page.getViewport({scale: 1});
                const result = pdfAPI.render(page, Math.min(640, 450 * base.width / base.height), 900000);
                task = result.task;
                await pdfAPI.deadline(task.promise, 15000, "PDF_RENDER_TIMEOUT");
                result.canvas.removeAttribute("style");
                show(result.canvas);
                return;
            }
        } catch (_) { task?.cancel(); }
        finally { if (pdf) await pdf.destroy().catch(() => {}); }
        previewState(art, preview, file ? "PDF tersedia · buka detail" : "Pratinjau belum tersedia", "missing");
    }
    const previewRecords = new WeakMap();
    const previewObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            previewObserver.unobserve(entry.target);
            const data = previewRecords.get(entry.target);
            if (data) { previewQueue.push(() => mountCertificatePreview(entry.target, data)); pumpPreviews(); }
        }
    }, {rootMargin: "220px 0px"}) : null;
    function observeCertificatePreview(art, data) {
        previewRecords.set(art, data);
        if (previewObserver) previewObserver.observe(art);
        else { previewQueue.push(() => mountCertificatePreview(art, data)); pumpPreviews(); }
    }

    function createCertificateElement(tagName, className, text) {
        const element = document.createElement(tagName);
        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;
        return element;
    }

    function createCertificateIcon(iconName) {
        const icon = document.createElement("i");
        icon.className = `fa-solid ${iconName || "fa-certificate"}`;
        icon.setAttribute("aria-hidden", "true");
        return icon;
    }

    function renderAdditionalCertificates() {
        if (!certificateContainer || certificateDetails.length <= 3) return;

        const fragment = document.createDocumentFragment();
        certificateDetails.slice(3).forEach((data, offset) => {
            const dataIndex = offset + 3;
            const cardNumber = String(dataIndex + 1).padStart(2, "0");
            const isPlaceholder = Boolean(data.isPlaceholder);
            const card = createCertificateElement("article", isPlaceholder ? "certificate-card certificate-card--placeholder" : "certificate-card");
            card.dataset.certificateCard = String(dataIndex);
            card.setAttribute("aria-label", isPlaceholder ? `Slot sertifikat ${cardNumber}, belum dilengkapi` : `Sertifikat ${data.title}`);

            const art = createCertificateElement("div", "certificate-art");
            art.setAttribute("aria-hidden", "true");
            const artTop = createCertificateElement("div", "certificate-art-top");
            artTop.append(
                createCertificateElement("span", "", "PORTFOLIO / CREDENTIAL"),
                createCertificateElement("span", "", cardNumber)
            );

            const emblem = createCertificateElement("div", "certificate-art-emblem");
            emblem.appendChild(createCertificateIcon(data.icon));

            const artLines = createCertificateElement("div", "certificate-art-lines");
            artLines.append(
                document.createElement("span"),
                document.createElement("span"),
                document.createElement("span")
            );

            const caption = createCertificateElement("span", "certificate-art-caption", data.artCaption || "CERTIFICATE / CREDENTIAL");
            art.append(artTop, emblem, artLines, caption);

            const bodyElement = createCertificateElement("div", "certificate-card-body");
            const meta = createCertificateElement("div", "certificate-meta");
            meta.appendChild(createCertificateElement("span", "", `${cardNumber} / ${data.category || "CREDENTIAL"}`));

            const statusClass = isPlaceholder ? "certificate-status certificate-status-pending" : "certificate-status";
            const status = createCertificateElement("span", statusClass);
            const statusIcon = isPlaceholder ? "fa-circle-info" : (data.document ? "fa-file-pdf" : "fa-circle-check");
            status.append(createCertificateIcon(statusIcon), document.createTextNode(` ${data.status || (isPlaceholder ? "MENUNGGU FILE" : "TERSEDIA")}`));
            meta.appendChild(status);

            const title = createCertificateElement("h3", "", data.title);
            const description = createCertificateElement("p", "", data.description);

            const issuer = createCertificateElement("div", "certificate-issuer");
            issuer.appendChild(createCertificateIcon("fa-building"));
            const issuerText = createCertificateElement("span", "", data.issuer || "Penerbit belum diisi");
            issuerText.appendChild(createCertificateElement("small", "", data.issuerDetail || (isPlaceholder ? "Menunggu dokumen asli" : "Informasi penerbit")));
            issuer.appendChild(issuerText);

            const button = createCertificateElement("button", "certificate-view-btn");
            button.type = "button";
            button.dataset.certificate = String(dataIndex);
            button.setAttribute("aria-label", `Lihat detail ${data.title}`);
            button.append(
                createCertificateElement("span", "", "Lihat Detail"),
                createCertificateIcon("fa-arrow-up-right-from-square")
            );

            bodyElement.append(meta, title, description, issuer, button);
            card.append(art, bodyElement);
            fragment.appendChild(card);
        });

        certificateContainer.appendChild(fragment);
    }

    renderAdditionalCertificates();

    // Existing first three cards retain their original layout; only their artwork
    // area is populated with the matching certificate image when the asset exists.
    if (certificateContainer) {
        $$(".certificate-card", certificateContainer).forEach((card, index) => {
            const art = $(".certificate-art", card);
            const data = certificateDetails[index];
            if (art && data && (data.image || data.thumbnail || data.document)) {
                observeCertificatePreview(art, data);
            }
        });
    }

    // Keep all original records available without a 30-card wall on mobile.
    const certificateSearch = $("#certificateSearch");
    const certificateCount = $("#certificateCount");
    const certificateMore = $("#certificateMore");
    const certificateMoreWrap = $("#certificateMoreWrap");
    const certificateTools = $("#certificateTools");
    const allCertificateCards = $$(".certificate-card", certificateContainer || document);
    let certificateLimit = 6;
    function updateCertificates() {
        const query = normalizeText(certificateSearch?.value);
        const matches = allCertificateCards.filter((card, i) => {
            const data = certificateDetails[i];
            return normalizeText(`${data?.title || ""} ${data?.issuer || ""} ${data?.description || ""} ${(data?.tags || []).join(" ")}`).includes(query);
        });
        const visible = new Set(matches.slice(0, certificateLimit));
        allCertificateCards.forEach(card => { card.hidden = !visible.has(card); });
        if (certificateCount) certificateCount.textContent = `${visible.size} dari ${matches.length} entri ditampilkan`;
        if (certificateMoreWrap) certificateMoreWrap.hidden = matches.length <= certificateLimit;
        const empty = $("#certificateEmpty");
        if (empty) empty.hidden = matches.length !== 0;
        requestScrollUI();
    }
    if (certificateTools) certificateTools.hidden = false;
    certificateSearch?.addEventListener("input", () => { certificateLimit = 6; updateCertificates(); });
    certificateMore?.addEventListener("click", () => { certificateLimit += 6; updateCertificates(); });
    updateCertificates();

    // Event delegation keeps both the original three cards and generated cards clickable.
    certificateContainer?.addEventListener("click", event => {
        const target = event.target instanceof Element
            ? event.target.closest("[data-certificate]")
            : null;
        if (!target || !certificateContainer.contains(target)) return;

        const index = Number(target.dataset.certificate);
        const data = Number.isInteger(index) ? certificateDetails[index] : null;
        if (data) openPopup(data);
    });

    /* -------------------- COPY EMAIL -------------------- */
    const emailToCopy = "fahrifajar379@gmail.com";
    async function copyEmail() {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(emailToCopy);
            } else {
                const input = document.createElement("textarea");
                input.value = emailToCopy;
                input.setAttribute("readonly", "");
                input.style.position = "fixed";
                input.style.opacity = "0";
                body.appendChild(input);
                input.select();
                const success = document.execCommand("copy");
                input.remove();
                if (!success) throw new Error("Clipboard tidak tersedia");
            }
            showToast("Alamat email berhasil disalin.");
        } catch (_error) {
            showToast(`Email: ${emailToCopy}`);
        }
    }
    copyEmailButton?.addEventListener("click", copyEmail);

    /* -------------------- LOW-COST REVEAL + SKILL BARS -------------------- */
    if (!reduceMotion && "IntersectionObserver" in window) {
        const revealItems = $$(".section-title, .about-container, .timeline-item, .skill-card, .project-card, .certificate-card, .experience-box, .contact-box");
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

        revealItems.forEach(item => {
            revealObserver.observe(item);
        });

        const skillObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-filled");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.35 });
        $$(".fill").forEach(bar => skillObserver.observe(bar));
    } else {
        $$(".fill").forEach(bar => bar.classList.add("is-filled"));
    }

    /* -------------------- MISSING IMAGE FALLBACKS -------------------- */
    function insertImageFallback(image) {
        if (!image || image.id === "popupImage" || image.dataset.fallbackAdded === "true") return;
        const parent = image.parentElement;
        if (!parent) return;
        image.dataset.fallbackAdded = "true";
        image.hidden = true;

        const fallback = document.createElement("div");
        fallback.className = "media-fallback";
        const context = parent.classList.contains("hero-photo") ? "hero"
            : parent.classList.contains("about-image") ? "about"
            : parent.classList.contains("project-card") ? "project"
            : parent.classList.contains("contact-photo") ? "contact" : "generic";
        fallback.classList.add(`media-fallback--${context}`);
        fallback.setAttribute("role", "img");
        fallback.setAttribute("aria-label", `${image.alt || "Gambar"} belum tersedia`);

        const mark = document.createElement("span");
        mark.className = "media-fallback-mark";
        mark.textContent = context === "project" ? "{ }" : context === "hero" || context === "about" ? "</>" : "IMG";
        const title = document.createElement("p");
        title.className = "media-fallback-title";
        title.textContent = context === "project"
            ? ($("h3", parent)?.textContent || image.alt || "Pratinjau proyek")
            : (image.alt || "Gambar portofolio");
        const caption = document.createElement("p");
        caption.className = "media-fallback-caption";
        caption.textContent = "MEDIA BELUM DITAMBAHKAN";
        fallback.append(mark, title, caption);
        image.insertAdjacentElement("beforebegin", fallback);
    }

    $$("img").forEach(image => {
        image.addEventListener("error", () => insertImageFallback(image), { once: true });
        if (image.complete && (image.currentSrc || image.getAttribute("src")) && image.naturalWidth === 0) insertImageFallback(image);
    });

    /* -------------------- FOOTER YEAR -------------------- */
    if (currentYear) currentYear.textContent = String(new Date().getFullYear());

    // Initialise positions and controls without a repeated animation loop.
    requestScrollUI();
    console.info("Portfolio initialised: navigation, projects, certificates and dialogs ready.");
})();
