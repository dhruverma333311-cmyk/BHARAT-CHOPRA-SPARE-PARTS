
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

let lightboxProduct = null;
let lightboxImageIndex = 0;

let audioContext = null;
let engineOscillators = [];
let engineGain = null;
let engineStarted = false;

let lightboxTouchStartX = 0;


/* =====================================================
   2. PRODUCT DATABASE
===================================================== */

const products = [

    /* ---------------------------------------------
       EXISTING PRODUCTS — RX100
    --------------------------------------------- */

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

    /* ---------------------------------------------
       EXISTING PRODUCT — RX135
    --------------------------------------------- */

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
    },

    /* ---------------------------------------------
       NEW PRODUCTS — RX100
    --------------------------------------------- */

    {
        id: 11,
        name: "Head Light",
        model: "RX100",
        category: "Electric Parts",
        description: "RX100 headlight assembly",
        code: "36L-H4115-V0",
        weight: "400g–500g",
        price: 800,

        images: [
            "https://imgbasket.com/i/CM_YpO1kXkyO_iYl7PjdZg.png",
            "https://imgbasket.com/i/0T-7b4JCvQ0LAB49YVu23Q.png"
        ],

        image: "https://imgbasket.com/i/CM_YpO1kXkyO_iYl7PjdZg.png"
    },

    {
        id: 12,
        name: "Fuel Tank",
        model: "RX100",
        category: "Body Parts",
        description: "Steel tank | Approx. 10–10.5 L | Black and other colours available",
        code: "36L-F4100-00-H9",
        weight: "6–7 kg",
        price: 3200,
        image: "https://imgbasket.com/i/UKR0Sq5CBHWFC1u-nbuWHQ.png"
    },

    {
        id: 13,
        name: "Butterfly Leg Guard",
        model: "RX100",
        category: "Body Parts",
        description: "Steel butterfly-style leg guard",
        code: "NAH0800",
        weight: "1.9–2.8 kg",
        price: 1500,

        images: [
            "https://imgbasket.com/i/c09FdJk2tMdqafF1t8NJgA.png",
            "https://imgbasket.com/i/6qHfhfBocY7oiH_76VCBPQ.png",
            "https://imgbasket.com/i/eYZK_qUbOjkG_V0XCVOpAA.png"
        ],

        image: "https://imgbasket.com/i/c09FdJk2tMdqafF1t8NJgA.png"
    },

    {
        id: 14,
        name: "Wiring",
        model: "RX100",
        category: "Electric Parts",
        description: "RX100 wiring assembly",
        code: "36L-H2590-00",
        weight: "250–300g",
        price: 1500,
        image: "https://imgbasket.com/i/Ta5dCGj7nfJMUs-B97n2AQ.png"
    },

    {
        id: 15,
        name: "Battery Charger",
        model: "RX100",
        category: "Electric Parts",
        description: "RX100 battery charging unit",
        code: "36L-H1960-V0",
        weight: "200–300g",
        price: 750,
        image: "https://imgbasket.com/i/CxRminuE_TpFghjE846Uaw.png"
    },

    {
        id: 16,
        name: "Handlebar",
        model: "RX100",
        category: "Controls",
        description: "RX100 replacement handlebar",
        code: "36L-F6111-00",
        weight: "1.0–1.5 kg",
        price: 800,
        image: "https://imgbasket.com/i/VFUDK-XLHRaYxG2DYwCRIg.png"
    },

    {
        id: 17,
        name: "Front Mudguard",
        model: "RX100",
        category: "Body Parts",
        description: "Steel front mudguard",
        code: "36L-F1510-00",
        weight: "900g–1,000g",
        price: 1500,
        image: "https://imgbasket.com/i/mdPTO7HH-IzVxH5RWdj6bg.png"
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
        name: "Electric Parts",
        icon: "⚡",
        description: "Headlight, wiring, battery charger and electrical parts."
    },

    {
        name: "Body Parts",
        icon: "🏍",
        description: "Fuel tank, mudguards, leg guards and body fittings."
    },

    {
        name: "Controls",
        icon: "◉",
        description: "Handlebars, levers, cables and control components."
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
   5. PRODUCT IMAGE HELPERS
===================================================== */

function getProductImages(product) {

    if (
        Array.isArray(product.images) &&
        product.images.length > 0
    ) {
        return product.images;
    }

    if (product.image) {
        return [product.image];
    }

    return [];

}


/* =====================================================
   6. SPEEDOMETER MARKS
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
   7. ENGINE SOUND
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

            const masterFilter = audioContext.createBiquadFilter();

            masterFilter.type = "lowpass";
            masterFilter.frequency.value = 650;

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
   8. SPEEDOMETER ANIMATION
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

            setTimeout(() => {

                openMainPage();

            }, 2000);

        }

    }

    requestAnimationFrame(animationFrame);

}


/* =====================================================
   9. INTRO TO MAIN PAGE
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
   10. CATEGORY RENDERING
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

            const productsSection =
                document.getElementById("products");

            if (productsSection) {
                productsSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

        categoryGrid.appendChild(card);

    });

}


/* =====================================================
   11. PRODUCT FILTERING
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
            product.code,
            product.weight,
            product.price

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
   12. PRODUCT IMAGE GALLERY
===================================================== */

function createProductGallery(product, card) {

    const imageWrapper =
        card.querySelector(".product-image-wrapper");

    const image =
        imageWrapper.querySelector("img");

    const images = getProductImages(product);

    let currentImageIndex = 0;

    let counter = null;

    /*
       Show arrows and counter only when
       a product has multiple photographs.
    */

    if (images.length > 1) {

        const previousButton = document.createElement("button");

        previousButton.type = "button";
        previousButton.className =
            "product-gallery-arrow product-gallery-prev";

        previousButton.setAttribute(
            "aria-label",
            "Previous product photo"
        );

        previousButton.innerHTML = "&#8249;";

        const nextButton = document.createElement("button");

        nextButton.type = "button";
        nextButton.className =
            "product-gallery-arrow product-gallery-next";

        nextButton.setAttribute(
            "aria-label",
            "Next product photo"
        );

        nextButton.innerHTML = "&#8250;";

        counter = document.createElement("span");

        counter.className = "product-gallery-counter";
        counter.setAttribute("aria-live", "polite");

        imageWrapper.appendChild(previousButton);
        imageWrapper.appendChild(nextButton);
        imageWrapper.appendChild(counter);

        previousButton.addEventListener("click", (event) => {

            event.preventDefault();
            event.stopPropagation();

            currentImageIndex =
                (currentImageIndex - 1 + images.length) %
                images.length;

            updateGalleryImage();

        });

        nextButton.addEventListener("click", (event) => {

            event.preventDefault();
            event.stopPropagation();

            currentImageIndex =
                (currentImageIndex + 1) %
                images.length;

            updateGalleryImage();

        });

    }


    function updateGalleryImage() {

        image.src = images[currentImageIndex];

        image.alt =
            `${product.name} - Photo ${currentImageIndex + 1}`;

        image.style.display = "block";

        const fallback =
            imageWrapper.querySelector(".image-error-message");

        if (fallback) {
            fallback.remove();
        }

        image.classList.remove("gallery-image-changing");

        // Restart gallery image animation.
        void image.offsetWidth;

        image.classList.add("gallery-image-changing");

        if (counter) {

            counter.textContent =
                `${currentImageIndex + 1} / ${images.length}`;

        }

    }


    function showImageError() {

        image.style.display = "none";

        let fallback =
            imageWrapper.querySelector(".image-error-message");

        if (!fallback) {

            fallback = document.createElement("p");

            fallback.className = "image-error-message";

            fallback.textContent =
                "PRODUCT IMAGE UNAVAILABLE";

            fallback.style.cssText = `
                position:absolute;
                inset:0;
                display:flex;
                align-items:center;
                justify-content:center;
                padding:15px;
                color:#999;
                text-align:center;
                font-family:Orbitron,sans-serif;
                font-size:10px;
                letter-spacing:1px;
            `;

            imageWrapper.appendChild(fallback);

        }

    }


    image.addEventListener("error", showImageError);

    image.addEventListener("load", () => {

        image.style.display = "block";

        const fallback =
            imageWrapper.querySelector(".image-error-message");

        if (fallback) {
            fallback.remove();
        }

    });


    /*
       The image opens the enlarged gallery.
       It starts from the currently selected photo.
    */

    imageWrapper.addEventListener("click", () => {

        openLightbox(product, currentImageIndex);

    });


    if (images.length > 1) {
        updateGalleryImage();
    }

}


/* =====================================================
   13. PRODUCT CARD CREATION
===================================================== */

function createProductCard(product) {

    const card = document.createElement("article");

    card.className = "product-card";

    const message =
        `Hello, I want to enquire about ${product.name} for ${product.model}. Part Code: ${product.code}. Price: Rs. ${product.price}.`;

    const whatsappLink =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


    const buyMessage =
        `Hello, I want to buy ${product.name} for ${product.model}. Part Code: ${product.code}. Listed Price: Rs. ${product.price}. Please confirm availability and ordering details.`;

    const buyNowLink =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buyMessage)}`;


    card.innerHTML = `

        <div class="product-image-wrapper">

            <img
                src="${getProductImages(product)[0] || ""}"
                alt="${product.name}"
                loading="lazy"
                decoding="async"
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
                    WHATSAPP INQUIRY
                </a>

                <a
                    href="${buyNowLink}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="buy-now-button"
                >
                    BUY NOW
                </a>

            </div>

        </div>

    `;


    createProductGallery(product, card);

    return card;

}


/* =====================================================
   14. DISPLAY PRODUCTS
===================================================== */

function renderProducts() {

    if (!productGrid) return;

    productGrid.innerHTML = "";

    visibleProducts = getFilteredProducts();

    if (selectedModelText) {
        selectedModelText.textContent =
            `YAMAHA ${selectedModel}`;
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
   15. MODEL SELECTION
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
   16. SEARCH FUNCTIONALITY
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
   17. CLEAR FILTERS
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
   18. PRODUCT IMAGE LIGHTBOX
===================================================== */

function openLightbox(product, startingImageIndex = 0) {

    const images = getProductImages(product);

    if (images.length === 0) return;

    lightboxProduct = product;

    lightboxImageIndex = Math.max(
        0,
        Math.min(startingImageIndex, images.length - 1)
    );

    showLightboxImage();

    if (imageLightbox) {
        imageLightbox.classList.remove("hidden");
    }

    document.body.style.overflow = "hidden";

}


function showLightboxImage() {

    if (!lightboxProduct) return;

    const images = getProductImages(lightboxProduct);

    if (images.length === 0) return;

    lightboxImageIndex =
        (lightboxImageIndex + images.length) % images.length;

    if (lightboxImage) {

        lightboxImage.src = images[lightboxImageIndex];

        lightboxImage.alt =
            `${lightboxProduct.name} - Photo ${lightboxImageIndex + 1}`;

    }

    if (lightboxCaption) {

        lightboxCaption.textContent =
            `${lightboxProduct.name} — ${lightboxProduct.model} (${lightboxImageIndex + 1}/${images.length})`;

    }

    /*
       Hide lightbox arrows when a product
       has only one photograph.
    */

    if (lightboxPrev) {
        lightboxPrev.classList.toggle(
            "hidden",
            images.length <= 1
        );
    }

    if (lightboxNext) {
        lightboxNext.classList.toggle(
            "hidden",
            images.length <= 1
        );
    }

}


function closeLightbox() {

    if (imageLightbox) {
        imageLightbox.classList.add("hidden");
    }

    if (lightboxImage) {
        lightboxImage.src = "";
    }

    if (lightboxCaption) {
        lightboxCaption.textContent = "";
    }

    lightboxProduct = null;
    lightboxImageIndex = 0;

    document.body.style.overflow = "";

}


function showPreviousImage() {

    if (!lightboxProduct) return;

    const images = getProductImages(lightboxProduct);

    if (images.length <= 1) return;

    lightboxImageIndex =
        (lightboxImageIndex - 1 + images.length) %
        images.length;

    showLightboxImage();

}


function showNextImage() {

    if (!lightboxProduct) return;

    const images = getProductImages(lightboxProduct);

    if (images.length <= 1) return;

    lightboxImageIndex =
        (lightboxImageIndex + 1) % images.length;

    showLightboxImage();

}


/* LIGHTBOX BUTTON EVENTS */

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


    /*
       Mobile swipe support:
       Swipe left  = next photograph
       Swipe right = previous photograph
    */

    imageLightbox.addEventListener("touchstart", (event) => {

        if (event.touches.length === 1) {

            lightboxTouchStartX =
                event.touches[0].clientX;

        }

    }, { passive: true });


    imageLightbox.addEventListener("touchend", (event) => {

        if (!lightboxProduct || event.changedTouches.length !== 1) {
            return;
        }

        const touchEndX =
            event.changedTouches[0].clientX;

        const difference =
            touchEndX - lightboxTouchStartX;

        if (Math.abs(difference) < 45) {
            return;
        }

        if (difference < 0) {
            showNextImage();
        } else {
            showPreviousImage();
        }

    }, { passive: true });

}


/* =====================================================
   19. KEYBOARD CONTROLS FOR LIGHTBOX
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
   20. MOBILE NAVIGATION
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
   21. NAVIGATION MODEL BUTTONS
===================================================== */

document.querySelectorAll(".model-button").forEach((button) => {

    button.addEventListener("click", () => {

        selectModel(button.dataset.model);

    });

});


/* =====================================================
   22. NEW ARRIVALS BUTTON
===================================================== */

const newArrivalsButton =
    document.querySelector(".new-arrivals-content .hero-button");

if (newArrivalsButton) {

    newArrivalsButton.addEventListener("click", () => {

        selectedCategory = "ALL";
        searchText = "";

        if (productSearch) {
            productSearch.value = "";
        }

        renderCategories();
        renderProducts();

        const productsSection =
            document.getElementById("products");

        if (productsSection) {
            productsSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

}


/* =====================================================
   23. INTRO BUTTON EVENTS
===================================================== */

if (startEngineBtn) {

    startEngineBtn.addEventListener("click", animateEngine);

}


/* =====================================================
   24. FOOTER YEAR
===================================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =====================================================
   25. INTRO PARTICLES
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
   26. PARTICLE ANIMATION STYLE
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
   27. INITIAL WEBSITE SETUP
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

    console.log(
        `${products.length} products loaded successfully.`
    );

}


initializeWebsite();

/* ================= END OF SCRIPT ================= */
