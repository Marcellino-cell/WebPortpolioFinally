(() => {
    "use strict";
    try { document.body.classList.toggle("dark", localStorage.getItem("theme") !== "light"); } catch (_) {}

    const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
        ? window.PORTFOLIO_PROJECTS
        : [];

    const params = new URLSearchParams(window.location.search);
    const rawSlug = params.get("project") || "";
    const aliases = new Map([["Website SMART PARKING SYSTEM", "smart-parking-system"], ["dompet-digital-sumatra", "smart-parking-system"], ["Website QUIZIZ EduGenAi", "quizizz-edugenai"], ["website-anniversary", "quizizz-edugenai"]]);
    const requestedSlug = aliases.get(rawSlug) || rawSlug;
    const project = projects.find(item => item.slug === requestedSlug);

    const titleEl = document.getElementById("projectTitle");
    const descriptionEl = document.getElementById("projectDescription");
    const summaryEl = document.getElementById("projectSummary");
    const categoryEl = document.getElementById("projectCategory");
    const numberEl = document.getElementById("projectNumber");
    const tagsEl = document.getElementById("projectTags");
    const cover = document.getElementById("projectCover");
    const coverFallback = document.getElementById("coverFallback");
    const barcodePanel = document.getElementById("bmiBarcodePanel");
    const barcodeImage = document.getElementById("bmiBarcodeImage");
    const barcodeLoading = document.getElementById("barcodeLoading");
    const barcodeError = document.getElementById("barcodeError");
    const barcodeNote = document.getElementById("barcodeNote");
    const barcodeTargetLink = document.getElementById("barcodeTargetLink");
    const openProjectWebsite = document.getElementById("openProjectWebsite");
    const projectLinkNote = document.getElementById("projectLinkNote");
    const notFound = document.getElementById("projectNotFound");

    function safeProjectUrl(projectItem) {
        const raw = String(projectItem?.url || "").trim();
        if (!raw || raw === "#") return "";

        try {
            const parsed = new URL(raw, window.location.href);
            if (!["http:", "https:", "file:"].includes(parsed.protocol)) return "";
            return parsed.href;
        } catch (error) {
            console.warn("URL proyek tidak valid:", raw);
            return "";
        }
    }

    function setNotFound() {
        if (titleEl) titleEl.textContent = "Proyek tidak ditemukan";
        if (descriptionEl) descriptionEl.textContent = "Tautan proyek tidak valid atau proyek tidak tercantum dalam katalog.";
        if (notFound) notFound.hidden = false;
        const grid = document.querySelector(".detail-grid");
        if (grid) grid.hidden = true;
    }

    function loadCover(projectItem) {
        if (!cover || !coverFallback) return;
        cover.alt = `Pratinjau ${projectItem.title}`;
        cover.hidden = true;
        coverFallback.hidden = false;
        cover.onload = () => {
            cover.hidden = false;
            coverFallback.hidden = true;
        };
        cover.onerror = () => {
            cover.hidden = true;
            coverFallback.hidden = false;
        };
        if (projectItem.image) { cover.src = projectItem.image; if (cover.complete && cover.naturalWidth) cover.onload(); }
        else {
            cover.hidden = true;
            coverFallback.hidden = false;
        }
    }

    function renderTags(tags) {
        if (!tagsEl) return;
        tagsEl.replaceChildren();
        (Array.isArray(tags) ? tags : []).forEach(tagText => {
            const tag = document.createElement("span");
            tag.className = "detail-tag";
            tag.textContent = String(tagText);
            tagsEl.appendChild(tag);
        });
    }

    function renderBarcode(projectItem, configuredUrl) {
        if (!barcodePanel || !barcodeImage) return;
        barcodePanel.hidden = false;
        barcodeImage.hidden = true;
        barcodeError.hidden = true;
        barcodeLoading.hidden = false;
        barcodeLoading.textContent = "Menyiapkan barcode...";

        const fallbackPageUrl = new URL(
            `project-detail.html?project=${encodeURIComponent(projectItem.slug)}`,
            window.location.href
        ).href;
        const targetUrl = configuredUrl || fallbackPageUrl;
        const localFile = new URL(targetUrl).protocol === "file:";

        if (barcodeTargetLink) {
            barcodeTargetLink.href = targetUrl;
            barcodeTargetLink.hidden = false;
        }
        if (barcodeNote) {
            if (!configuredUrl && localFile) {
                barcodeNote.textContent = "Belum ada URL website live. Kode QR otomatis memerlukan alamat website publik agar dapat dipindai dari HP.";
            } else if (!configuredUrl) {
                barcodeNote.textContent = "Belum ada URL aplikasi BMI terpisah. Kode QR otomatis mengarah ke halaman detail BMI ini, bukan aplikasi terpisah.";
            } else {
                barcodeNote.textContent = "Kode QR otomatis mengarah ke website BMI yang telah dikonfigurasi.";
            }
        }

        let hasTriedQrFallback = false;
        const useGeneratedQr = () => {
            if (hasTriedQrFallback) {
                barcodeLoading.hidden = true;
                barcodeImage.hidden = true;
                barcodeError.hidden = false;
                return;
            }
            hasTriedQrFallback = true;
            const parsedTarget = new URL(targetUrl);
            if (localFile || ["localhost", "127.0.0.1", "[::1]"].includes(parsedTarget.hostname)) {
                barcodeLoading.hidden = true;
                barcodeError.textContent = "Kode QR memerlukan alamat website yang dapat diakses HP. Publikasikan proyek atau gunakan gambar QR asli.";
                barcodeError.hidden = false;
                if (barcodeTargetLink) barcodeTargetLink.hidden = true;
                return;
            }
            const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=340x340&margin=12&data=" + encodeURIComponent(targetUrl);
            barcodeImage.onload = () => {
                barcodeLoading.hidden = true;
                barcodeError.hidden = true;
                barcodeImage.hidden = false;
            };
            barcodeImage.onerror = () => {
                barcodeLoading.hidden = true;
                barcodeImage.hidden = true;
                barcodeError.hidden = false;
            };
            barcodeImage.src = qrUrl;
        };

        barcodeImage.onload = () => {
            barcodeLoading.hidden = true;
            barcodeError.hidden = true;
            barcodeImage.hidden = false;
        };
        barcodeImage.onerror = () => {
            if (!hasTriedQrFallback) {
                useGeneratedQr();
            } else {
                barcodeLoading.hidden = true;
                barcodeImage.hidden = true;
                barcodeError.hidden = false;
            }
        };

        window.setTimeout(() => {
            if (!barcodeLoading.hidden) {
                barcodeImage.onload = barcodeImage.onerror = null;
                barcodeLoading.hidden = true;
                barcodeError.hidden = false;
            }
        }, 12000);
        const photoPath = String(projectItem.barcodeImage || "").trim();
        if (photoPath) {
            // If the user supplies their real barcode photo, it is preferred over generated QR.
            barcodeImage.src = photoPath;
        } else {
            useGeneratedQr();
        }
    }

    function renderProject(projectItem) {
        const configuredUrl = safeProjectUrl(projectItem);
        const isBmi = projectItem.slug === "bmi-health-tracker";

        document.title = `${projectItem.title} | Marcellino Portfolio`;
        if (titleEl) titleEl.textContent = projectItem.title;
        if (descriptionEl) descriptionEl.textContent = projectItem.description || "Detail proyek portofolio.";
        if (summaryEl) summaryEl.textContent = projectItem.description || "Belum ada ringkasan proyek.";
        if (categoryEl) categoryEl.textContent = String(projectItem.category || "project").replaceAll("-", " ").toUpperCase();
        if (numberEl) numberEl.textContent = String(Number(projectItem.index) + 1).padStart(2, "0");

        renderTags(projectItem.tags);
        loadCover(projectItem);

        if (configuredUrl && openProjectWebsite) {
            openProjectWebsite.href = configuredUrl;
            openProjectWebsite.hidden = false;
            projectLinkNote.hidden = true;
        } else {
            if (openProjectWebsite) openProjectWebsite.hidden = true;
            if (projectLinkNote) {
                projectLinkNote.hidden = false;
                projectLinkNote.textContent = "Website proyek belum tersedia untuk diakses publik.";
            }
        }

        if (isBmi) {
            renderBarcode(projectItem, configuredUrl);
        } else if (barcodePanel) {
            barcodePanel.hidden = true;
        }
    }

    if (document.getElementById("currentYear")) {
        document.getElementById("currentYear").textContent = String(new Date().getFullYear());
    }

    if (!project) {
        setNotFound();
    } else {
        renderProject(project);
    }
})();
