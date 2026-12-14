
/* =====================================================
   BHARAT CHOPRA YAMAHA
   RX100 & RX135 SPARE PARTS WEBSITE
   VANILLA JAVASCRIPT
===================================================== */

"use strict";

/* =====================================================
   1. WEBSITE SETTINGS
===================================================== */

const WHATSAPP_NUMBER = "918708537298";
const PHONE_NUMBER = "+918708537298";

let selectedModel = "RX100";
let selectedCategory = "ALL";
let searchText = "";

let visibleProducts = [];
let lightboxIndex = 0;

let audioContext = null;
let engineOscillators = [];
let engineGain = null;
let engineStarted = false;


/* =====================================================
   2. PRODUCT DATABASE

   Photos are loaded through image links.
   More products and photo links can be added here.
===================================================== */

const products = [

    {
        id: 1,
        name: "Full Engine Gasket / Packing Kit",
        model: "RX100",
        category: "Engine Parts",
        description: "Yamaha Genuine Parts & Accessories",
        code: "36L-W6602-09",
        weight: "85g–150g",
        price: 450,
        image: "https://imgbasket.com/i/5fpjeH32KB2SaZRGbMcgrg.jpg"
    },

    {
        id: 2,
        name: "Cylinder Block & Piston Kit (Bore Kit)",
        model: "RX100",
        category: "Engine Parts",
        description: "G-4 Casting with Goetze Rings",
        code: "1V1-11311-00 / 36L-11311-00",
        weight: "3.3–3.5 kg",
        price: 8500,
        image: "https://imgbasket.com/i/JcdQJx7Mzf4e04jI7N1X0A.jpg"
    },

    {
        id: 3,
        name: "Clutch Housing",
        model: "RX100",
        category: "Engine Parts",
        description: "Clutch assembly component",
        code: "401-16111-00-30",
        weight: "1.5–1.65 kg",
        price: 8500,
        image: "https://imgbasket.com/i/mA8gMkTQrO-PqNz0ikduIw.jpg"
    },

    {
        id: 4,
        name: "Plate Clutch 1 (4-Piece Set)",
        model: "RX100",
        category: "Engine Parts",
        description: "Clutch plate set",
        code: "5RE-E6324-10",
        weight: "250–300g",
        price: 800,
        image: "https://imgbasket.com/i/yjcymwlt8ZCrXWdp9btNQw.jpg"
    },

    {
        id: 5,
        name: "Pressure Plate (4-Piece Set)",
        model: "RX100",
        category: "Engine Parts",
        description: "Clutch pressure plate set",
        code: "36L-E6324-00",
        weight: "250–300g",
        price: 800,
        image: "https://imgbasket.com/i/yjcymwlt8ZCrXWdp9btNQw.jpg"
    },

    {
        id: 6,
        name: "Engine Oil Seal Kit (Set of 6)",
        model: "RX100",
        category: "Engine Parts",
        description: "Set of 6 engine oil seals",
        code: "36L-W6621-00",
        weight: "60–90g",
        price: 350,
        image: "https://imgbasket.com/i/oN6XNUO8idl0YZLnAF33NQ.jpg"
    },

    {
        id: 7,
        name: "Piston",
        model: "RX100",
        category: "Engine Parts",
        description: "RX100 piston",
        code: "23L-11601-10",
        weight: "150–300 grams",
        price: 2500,
        image: "https://imgbasket.com/i/0JTgCYbbGktsCpOhyfLegQ.jpg"
    },

    {
        id: 8,
        name: "Crankshaft Bearing",
        model: "RX100",
        category: "Engine Parts",
        description: "RX100 crankshaft bearing",
        code: "36L-W6620-00",
        weight: "Approx. 500–600 grams",
        price: 1500,
        image: "https://imgbasket.com/i/4f1uS53AJ-lFIriLI-23CQ.jpg"
    },

    {
        id: 9,
        name: "Engine Side Cover",
        model: "RX100",
        category: "Engine Parts",
        description: "RX100 engine side cover",
        code: "36LE54210000",
        weight: "Approx. 2.2–2.6 kg",
        price: 5600,
        image: "https://imgbasket.com/i/ksyFS4gOyYAJoecXjoFeew.jpg"
    },

    {
        id: 10,
        name: "Cylinder Block",
        model: "RX135",
        category: "Engine Parts",
        description: "RX135 Y1 / Y2 fitment",
        code: "4TL-E1311-10",
        weight: "2.4–2.6 kg",
        price: 9500,
        image: "https://imgbasket.com/i/eUGkH7oPAohfL8HDp4qUwA.jpg"
    }

];


/* =====================================================
   3. CATEGORY DATABASE
===================================================== */

const categories = [

    {
        name: "Engine Parts",
        icon: "⚙",
        description: "Piston, cylinder, crankshaft, clutch and engine components."
    },

    {
        name: "Electrical",
        icon: "⚡",
        description: "Headlight, tail light, wiring, ignition and electrical parts."
    },

    {
        name: "Body Parts",
        icon: "🏍",
        description: "Mudguards, side panels, seat, tank and body fittings."
    },

    {
        name: "Brake & Controls",
        icon: "◉",
        description: "Brake shoes, levers, cables, gear lever and controls."
    },

    {
        name: "Fuel System",
        icon: "⛽",
        description: "Carburetor, fuel tap, petrol pipe and air filter."
    },

    {
        name: "Exhaust",
        icon: "〰",
        description: "Silencer, exhaust pipe and mounting components."
    },

    {
        name: "Wheels & Suspension",
        icon: "◎",
        description: "Wheels, rims, tyres, forks and shock absorbers."
    },

    {
        name: "Meter & Accessories",
        icon: "▣",
        description: "Speedometer, meter cable, mirrors and accessories."
    }

];


/* =====================================================
   4. COMMON ELEMENTS
===================================================== */

const introPage = document.getElementById("introPage");
const mainPage = document.getElementById("mainPage");

const startEngineBtn = document.getElementById("startEngineBtn");

const speedValue = document.getElementById("speedValue");
const speedNeedle = document.getElementById("speedNeedle");
const meterProgress = document.getElementById("meterProgress");
const meterMarks = document.getElementById("meterMarks");

const engineStatus = document.getElementById("engineStatus");

const categoryGrid = document.getElementById("categoryGrid");
const productGrid = document.getElementById("productGrid");

const selectedModelText = document.getElementById("selectedModelText");
const activeFilter = document.getElementById("activeFilter");

const productSearch = document.getElementById("productSearch");
const searchButton = document.getElementById("searchButton");

const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const noProducts = document.getElementById("noProducts");

const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNavigation = document.querySelector(".main-navigation");


/* =====================================================
   5. SPEEDOMETER MARKS
===================================================== */

function createSpeedometerMarks() {

    if (!meterMarks) return;

    meterMarks.innerHTML = "";

    for (let i = 0; i <= 16; i++) {

        const angle = Math.PI + (Math.PI * i / 16);

        const outerRadius = 180;
        const innerRadius = i % 2 === 0 ? 164 : 170;

        const x1 = 250 + outerRadius * Math.cos(angle);
        const y1 = 245 + outerRadius * Math.sin(angle);

        const x2 = 250 + innerRadius * Math.cos(angle);
        const y2 = 245 + innerRadius * Math.sin(angle);

        const line = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);

        meterMarks.appendChild(line);

        if (i % 2 === 0) {

            const text = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "text"
            );

            const textRadius = 145;

            text.setAttribute(
                "x",
                250 + textRadius * Math.cos(angle)
            );

            text.setAttribute(
                "y",
                245 + textRadius * Math.sin(angle) + 4
            );

            text.textContent = i * 10;

            meterMarks.appendChild(text);
        }

    }

}


function updateSpeedometer(speed) {

    const safeSpeed = Math.max(0, Math.min(160, speed));

    const percentage = safeSpeed / 160;

    const needleAngle = -90 + (percentage * 180);

    if (speedValue) {
        speedValue.textContent = String(
            Math.round(safeSpeed)
        ).padStart(3, "0");
    }

    if (speedNeedle) {
        speedNeedle.style.transform =
            `rotate(${needleAngle}deg)`;
    }

    if (meterProgress) {
        meterProgress.style.strokeDashoffset =
            581 * (1 - percentage);
    }

}


/* =====================================================
   6. ENGINE SOUND
   Generated using Web Audio API
===================================================== */

function startEngineSound() {

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
        return false;
    }

    try {

        if (!audioContext) {

            audioContext = new AudioContextClass();

            engineGain = audioContext.createGain();

            engineGain.gain.value = 0;

            engineGain.connect(audioContext.destination);

            const masterFilter = audioContext.createBiquadFilter();

            masterFilter.type = "lowpass";
            masterFilter.frequency.value = 650;

            engineGain.disconnect();
            engineGain.connect(masterFilter);
            masterFilter.connect(audioContext.destination);

            const oscillator1 = audioContext.createOscillator();
            const oscillator2 = audioContext.createOscillator();

            const oscillatorGain1 = audioContext.createGain();
            const oscillatorGain2 = audioContext.createGain();

            oscillator1.type = "sawtooth";
            oscillator2.type = "square";

            oscillator1.frequency.value = 45;
            oscillator2.frequency.value = 90;

            oscillatorGain1.gain.value = 0.65;
            oscillatorGain2.gain.value = 0.18;

            oscillator1.connect(oscillatorGain1);
            oscillator2.connect(oscillatorGain2);

            oscillatorGain1.connect(engineGain);
            oscillatorGain2.connect(engineGain);

            oscillator1.start();
            oscillator2.start();

            engineOscillators = [
                oscillator1,
                oscillator2
            ];

        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const now = audioContext.currentTime;

        engineGain.gain.cancelScheduledValues(now);

        engineGain.gain.setValueAtTime(
            engineGain.gain.value,
            now
        );

        engineGain.gain.linearRampToValueAtTime(
            0.13,
            now + 0.3
        );

        engineOscillators[0].frequency.cancelScheduledValues(now);
        engineOscillators[1].frequency.cancelScheduledValues(now);

        engineOscillators[0].frequency.setValueAtTime(45, now);
        engineOscillators[0].frequency.linearRampToValueAtTime(120, now + 2.3);
        engineOscillators[0].frequency.linearRampToValueAtTime(65, now + 4.2);

        engineOscillators[1].frequency.setValueAtTime(90, now);
        engineOscillators[1].frequency.linearRampToValueAtTime(240, now + 2.3);
        engineOscillators[1].frequency.linearRampToValueAtTime(130, now + 4.2);

        return true;

    } catch (error) {

        console.warn("Engine audio could not start:", error);

        return false;

    }

}


function stopEngineSound() {

    if (!audioContext || !engineGain) return;

    const now = audioContext.currentTime;

    engineGain.gain.cancelScheduledValues(now);

    engineGain.gain.setValueAtTime(
        engineGain.gain.value,
        now
    );

    engineGain.gain.linearRampToValueAtTime(
        0,
        now + 0.6
    );

}


/* =====================================================
   7. SPEEDOMETER ANIMATION
===================================================== */

function animateEngine() {

    if (engineStarted) return;

    engineStarted = true;

    if (startEngineBtn) {
        startEngineBtn.disabled = true;
        startEngineBtn.textContent = "ENGINE STARTING...";
    }

    if (engineStatus) {
        engineStatus.textContent = "IGNITION ON — ENGINE REVVING";
    }

    const audioAvailable = startEngineSound();

    const startTime = performance.now();
    const duration = 4500;

    function animationFrame(currentTime) {

        const elapsed = currentTime - startTime;

        const progress = Math.min(elapsed / duration, 1);

        let speed;

        if (progress < 0.58) {

            const ramp = progress / 0.58;

            speed = 160 * (1 - Math.pow(1 - ramp, 2));

        } else {

            const ramp = (progress - 0.58) / 0.42;

            speed = 160 * (1 - ramp);

        }

        updateSpeedometer(speed);

        if (progress < 1) {

            requestAnimationFrame(animationFrame);

        } else {

            updateSpeedometer(0);

            if (engineStatus) {
                engineStatus.textContent =
                    audioAvailable
                    ? "ENGINE READY — OPENING WEBSITE..."
                    : "SYSTEM READY — OPENING WEBSITE...";
            }

            if (startEngineBtn) {
                startEngineBtn.textContent = "ENGINE STARTED ✓";
            }

            stopEngineSound();

            // Animation complete hone ke exactly 2 seconds baad
            // automatically Page 2 open hogi.
            setTimeout(() => {

                openMainPage();

            }, 2000);

        }

    }

    requestAnimationFrame(animationFrame);

}


/* =====================================================
   8. INTRO TO MAIN PAGE
===================================================== */

function openMainPage() {

    if (!engineStarted) return;

    stopEngineSound();

    if (introPage) {
        introPage.classList.add("hidden");
    }

    if (mainPage) {
        mainPage.classList.remove("hidden");
    }

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    renderCategories();
    renderProducts();

}


/* =====================================================
   9. CATEGORY RENDERING
===================================================== */

function renderCategories() {

    if (!categoryGrid) return;

    categoryGrid.innerHTML = "";

    categories.forEach((category) => {

        const card = document.createElement("div");

        card.className = "category-card";

        if (selectedCategory === category.name) {
            card.classList.add("active");
        }

        card.innerHTML = `
            <span class="category-icon">
                ${category.icon}
            </span>

            <h3>${category.name}</h3>

            <p>${category.description}</p>
        `;

        card.addEventListener("click", () => {

            selectedCategory =
                selectedCategory === category.name
                ? "ALL"
                : category.name;

            renderCategories();
            renderProducts();

            document.getElementById("products").scrollIntoView({
                behavior: "smooth"
            });

        });

        categoryGrid.appendChild(card);

    });

}


/* =====================================================
   10. PRODUCT FILTERING
===================================================== */

function getFilteredProducts() {

    return products.filter((product) => {

        const matchesModel =
            product.model === selectedModel;

        const matchesCategory =
            selectedCategory === "ALL" ||
            product.category === selectedCategory;

        const searchableText = [

            product.name,
            product.model,
            product.category,
            product.description,
            product.code

        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(searchText.toLowerCase());

        return (
            matchesModel &&
            matchesCategory &&
            matchesSearch
        );

    });

}


/* =====================================================
   11. PRODUCT CARD CREATION
===================================================== */

function createProductCard(product) {

    const card = document.createElement("article");

    card.className = "product-card";

    const message =
        `Hello, I want to enquire about ${product.name} for ${product.model}. Part Code: ${product.code}.`;

    const whatsappLink =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    card.innerHTML = `

        <div class="product-image-wrapper">

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <span class="product-model-tag">
                ${product.model}
            </span>

            <span class="product-image-zoom">⌕</span>

        </div>

        <div class="product-info">

            <p class="product-category-label">
                ${product.category}
            </p>

            <h3>${product.name}</h3>

            <p class="product-description">
                ${product.description}
            </p>

            <div class="product-meta">

                <div>
                    <span>Part Code</span>
                    <strong>${product.code}</strong>
                </div>

                <div>
                    <span>Weight</span>
                    <strong>${product.weight}</strong>
                </div>

                <div>
                    <span>Price</span>
                    <strong class="product-price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </strong>
                </div>

                <div>
                    <span>Model</span>
                    <strong>${product.model}</strong>
                </div>

            </div>

            <div class="product-actions">

                <a
                    href="${whatsappLink}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="enquire-button"
                >
                    WHATSAPP ENQUIRE
                </a>

                <a
                    href="tel:${PHONE_NUMBER}"
                    class="product-call-button"
                >
                    CALL NOW
                </a>

            </div>

        </div>

    `;

    const image = card.querySelector("img");

    image.addEventListener("error", () => {

        image.style.display = "none";

        const imageWrapper =
            card.querySelector(".product-image-wrapper");

        const message = document.createElement("p");

        message.textContent = "PRODUCT IMAGE UNAVAILABLE";

        message.style.cssText = `
            position:absolute;
            inset:0;
            display:flex;
            align-items:center;
            justify-content:center;
            color:#999;
            font-family:Orbitron,sans-serif;
            font-size:10px;
            letter-spacing:1px;
        `;

        imageWrapper.appendChild(message);

    });

    card.querySelector(".product-image-wrapper")
        .addEventListener("click", () => {

            openLightbox(product);

        });

    return card;

}


/* =====================================================
   12. DISPLAY PRODUCTS
===================================================== */

function renderProducts() {

    if (!productGrid) return;

    productGrid.innerHTML = "";

    visibleProducts = getFilteredProducts();

    if (selectedModelText) {
        selectedModelText.textContent = `YAMAHA ${selectedModel}`;
    }

    if (activeFilter) {

        let filterText = selectedCategory;

        if (searchText) {
            filterText += ` / SEARCH: ${searchText}`;
        }

        activeFilter.textContent =
            filterText === "ALL"
            ? "ALL PRODUCTS"
            : filterText.toUpperCase();

    }

    if (visibleProducts.length === 0) {

        if (noProducts) {
            noProducts.classList.remove("hidden");
        }

        return;

    }

    if (noProducts) {
        noProducts.classList.add("hidden");
    }

    visibleProducts.forEach((product) => {

        const card = createProductCard(product);

        productGrid.appendChild(card);

    });

}


/* =====================================================
   13. MODEL SELECTION
===================================================== */

function selectModel(model) {

    if (model !== "RX100" && model !== "RX135") {
        return;
    }

    selectedModel = model;

    selectedCategory = "ALL";
    searchText = "";

    if (productSearch) {
        productSearch.value = "";
    }

    document.querySelectorAll(".model-button").forEach((button) => {

        button.classList.toggle(
            "active",
            button.dataset.model === model
        );

    });

    renderCategories();
    renderProducts();

}


/* =====================================================
   14. SEARCH FUNCTIONALITY
===================================================== */

function performSearch() {

    if (!productSearch) return;

    searchText = productSearch.value.trim();

    renderProducts();

}


if (productSearch) {

    productSearch.addEventListener("input", () => {

        searchText = productSearch.value.trim();

        renderProducts();

    });

}

if (searchButton) {

    searchButton.addEventListener("click", performSearch);

}


/* =====================================================
   15. CLEAR FILTERS
===================================================== */

function clearFilters() {

    selectedCategory = "ALL";
    searchText = "";

    if (productSearch) {
        productSearch.value = "";
    }

    renderCategories();
    renderProducts();

}


if (clearFiltersBtn) {

    clearFiltersBtn.addEventListener("click", clearFilters);

}


/* =====================================================
   16. PRODUCT IMAGE LIGHTBOX
===================================================== */

function openLightbox(product) {

    const index = visibleProducts.findIndex(
        (item) => item.id === product.id
    );

    if (index < 0) return;

    lightboxIndex = index;

    showLightboxImage();

    if (imageLightbox) {
        imageLightbox.classList.remove("hidden");
    }

    document.body.style.overflow = "hidden";

}


function showLightboxImage() {

    const product = visibleProducts[lightboxIndex];

    if (!product) return;

    if (lightboxImage) {
        lightboxImage.src = product.image;
        lightboxImage.alt = product.name;
    }

    if (lightboxCaption) {
        lightboxCaption.textContent =
            `${product.name} — ${product.model}`;
    }

}


function closeLightbox() {

    if (imageLightbox) {
        imageLightbox.classList.add("hidden");
    }

    if (lightboxImage) {
        lightboxImage.src = "";
    }

    document.body.style.overflow = "";

}


function showPreviousImage() {

    if (visibleProducts.length === 0) return;

    lightboxIndex =
        (lightboxIndex - 1 + visibleProducts.length) %
        visibleProducts.length;

    showLightboxImage();

}


function showNextImage() {

    if (visibleProducts.length === 0) return;

    lightboxIndex =
        (lightboxIndex + 1) % visibleProducts.length;

    showLightboxImage();

}


if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener("click", showPreviousImage);
}

if (lightboxNext) {
    lightboxNext.addEventListener("click", showNextImage);
}


if (imageLightbox) {

    imageLightbox.addEventListener("click", (event) => {

        if (event.target === imageLightbox) {
            closeLightbox();
        }

    });

}


/* =====================================================
   17. KEYBOARD CONTROLS FOR LIGHTBOX
===================================================== */

document.addEventListener("keydown", (event) => {

    if (!imageLightbox || imageLightbox.classList.contains("hidden")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowLeft") {
        showPreviousImage();
    }

    if (event.key === "ArrowRight") {
        showNextImage();
    }

});


/* =====================================================
   18. MOBILE NAVIGATION
===================================================== */

if (mobileMenuBtn && mainNavigation) {

    mobileMenuBtn.addEventListener("click", () => {

        mainNavigation.classList.toggle("open");

    });

    mainNavigation.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            mainNavigation.classList.remove("open");

        });

    });

}


/* =====================================================
   19. NAVIGATION MODEL BUTTONS
===================================================== */

document.querySelectorAll(".model-button").forEach((button) => {

    button.addEventListener("click", () => {

        selectModel(button.dataset.model);

    });

});


/* =====================================================
   20. NEW ARRIVALS BUTTON
===================================================== */

const newArrivalsButton =
    document.querySelector(".new-arrivals-content .hero-button");

if (newArrivalsButton) {

    newArrivalsButton.addEventListener("click", () => {

        selectedCategory = "ALL";

        renderCategories();
        renderProducts();

    });

}


/* =====================================================
   21. INTRO BUTTON EVENTS
===================================================== */

if (startEngineBtn) {

    startEngineBtn.addEventListener("click", animateEngine);

}


/* =====================================================
   22. FOOTER YEAR
===================================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =====================================================
   23. INTRO PARTICLES
===================================================== */

function createIntroParticles() {

    const particleContainer =
        document.getElementById("introParticles");

    if (!particleContainer) return;

    particleContainer.innerHTML = "";

    for (let i = 0; i < 28; i++) {

        const particle = document.createElement("span");

        const left = Math.random() * 100;
        const delay = Math.random() * 8;
        const duration = 5 + Math.random() * 7;
        const size = 2 + Math.random() * 3;

        particle.style.cssText = `
            position:absolute;
            left:${left}%;
            bottom:-10px;
            width:${size}px;
            height:${size}px;
            border-radius:50%;
            background:#ff4b00;
            opacity:0;
            box-shadow:0 0 10px #ff4b00;
            animation:particleRise ${duration}s ${delay}s linear infinite;
        `;

        particleContainer.appendChild(particle);

    }

}


/* =====================================================
   24. PARTICLE ANIMATION STYLE
===================================================== */

const particleStyle = document.createElement("style");

particleStyle.textContent = `

    @keyframes particleRise {

        0% {
            transform:translateY(0) scale(0.5);
            opacity:0;
        }

        15% {
            opacity:0.8;
        }

        85% {
            opacity:0.5;
        }

        100% {
            transform:translateY(-100vh) scale(1.2);
            opacity:0;
        }

    }

`;

document.head.appendChild(particleStyle);


/* =====================================================
   25. INITIAL WEBSITE SETUP
===================================================== */

function initializeWebsite() {

    createSpeedometerMarks();

    updateSpeedometer(0);

    createIntroParticles();

    renderCategories();

    renderProducts();

    selectModel("RX100");

    console.log(
        "BHARAT CHOPRA YAMAHA WEBSITE INITIALIZED"
    );

    console.log(
        "RX100 and RX135 product system ready."
    );

}


initializeWebsite();

/* ================= END OF SCRIPT ================= */
