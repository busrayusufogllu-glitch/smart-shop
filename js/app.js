// // // const API_URL = "https://dummyjson.com/products?limit=20";

// // // const productList = document.getElementById("productList");
// // // const searchInput = document.getElementById("searchInput");
// // // const message = document.getElementById("message");
// // // const refreshBtn = document.getElementById("refreshBtn");

// // // const detailView = document.getElementById("detailView");
// // // const productDetail = document.getElementById("productDetail");
// // // const backBtn = document.getElementById("backBtn");

// // // let products = [];

// // // async function fetchProducts() {

// // //     message.textContent = "Ürünler yükleniyor...";
// // //     refreshBtn.disabled = true;

// // //     try {

// // //         const response = await fetch(API_URL);

// // //         if (!response.ok) {
// // //             throw new Error("API bağlantı hatası");
// // //         }

// // //         const data = await response.json();

// // //         products = data.products;

// // //         renderProducts(products);

// // //         message.textContent =
// // //             `${products.length} ürün yüklendi.`;

// // //     } catch (error) {

// // //         console.error(error);

// // //         message.textContent =
// // //             "Ürünler yüklenemedi. İnternet bağlantınızı kontrol ediniz.";

// // //     } finally {

// // //         refreshBtn.disabled = false;

// // //     }

// // // }


// // // function renderProducts(productArray) {

// // //     productList.replaceChildren();

// // //     if (productArray.length === 0) {

// // //         message.textContent = "Ürün bulunamadı.";

// // //         return;

// // //     }

// // //     productArray.forEach(function (product) {

// // //         const card = document.createElement("article");

// // //         card.className = "product-card";

// // //         const image = document.createElement("img");

// // //         image.src = product.thumbnail;
// // //         image.alt = product.title;

// // //         const title = document.createElement("h3");

// // //         title.textContent = product.title;

// // //         const category = document.createElement("span");

// // //         category.className = "category";
// // //         category.textContent = product.category;

// // //         const price = document.createElement("p");

// // //         price.className = "price";
// // //         price.textContent = `$${product.price.toFixed(2)}`;

// // //         const button = document.createElement("button");

// // //         button.textContent = "İncele";

// // //         button.addEventListener("click", function () {

// // //             showProductDetail(product.id);

// // //         });

// // //         card.append(image, title, category, price, button);

// // //         productList.appendChild(card);

// // //     });

// // // }


// // // searchInput.addEventListener("input", function () {

// // //     const searchText = searchInput.value
// // //         .trim()
// // //         .toLocaleLowerCase("tr-TR");

// // //     const filteredProducts = products.filter(function (product) {

// // //         return product.title
// // //             .toLocaleLowerCase("tr-TR")
// // //             .includes(searchText);

// // //     });

// // //     message.textContent =
// // //         `${filteredProducts.length} ürün bulundu.`;

// // //     renderProducts(filteredProducts);

// // // });

// // // function showProductDetail(productId) {

// // //     const product = products.find(function (item) {

// // //         return item.id === productId;

// // //     });

// // //     if (!product) {
// // //         return;
// // //     }

// // //     productList.hidden = true;
// // //     detailView.hidden = false;

// // //     document.querySelector(".search-area").hidden = true;

// // //     message.hidden = true;

// // //     productDetail.replaceChildren();

// // //     const image = document.createElement("img");
// // //     image.src = product.thumbnail;
// // //     image.alt = product.title;

// // //     const title = document.createElement("h2");
// // //     title.textContent = product.title;

// // //     const price = document.createElement("p");
// // //     price.className = "price";
// // //     price.textContent = `$${product.price.toFixed(2)}`;

// // //     const description = document.createElement("p");
// // //     description.textContent = product.description;

// // //     const category = document.createElement("p");
// // //     category.textContent = `Kategori: ${product.category}`;

// // //     const rating = document.createElement("p");
// // //     rating.textContent = `Puan: ${product.rating} / 5`;

// // //     const stock = document.createElement("p");
// // //     stock.textContent = `Stok: ${product.stock}`;

// // //     productDetail.append(
// // //         image,
// // //         title,
// // //         price,
// // //         description,
// // //         category,
// // //         rating,
// // //         stock
// // //     );

// // //     window.scrollTo(0, 0);

// // // }

// // // backBtn.addEventListener("click", function () {

// // //     detailView.hidden = true;
// // //     productList.hidden = false;

// // //     document.querySelector(".search-area").hidden = false;

// // //     message.hidden = false;

// // // });

// // // refreshBtn.addEventListener("click", function () {

// // //     searchInput.value = "";

// // //     fetchProducts();

// // // });
// // // if ("serviceWorker" in navigator) {

// // //     window.addEventListener("load", async function () {

// // //         try {

// // //             const registration =
// // //                 await navigator.serviceWorker.register("./sw.js");

// // //             console.log(
// // //                 "Service Worker kaydedildi:",
// // //                 registration.scope
// // //             );

// // //         } catch (error) {

// // //             console.error(
// // //                 "Service Worker kayıt hatası:",
// // //                 error
// // //             );

// // //         }

// // //     });

// // // }
// // // const connectionStatus =
// // //     document.getElementById("connectionStatus");

// // // function updateConnectionStatus() {

// // //     if (navigator.onLine) {

// // //         connectionStatus.textContent =
// // //             "● Çevrim içi";

// // //         connectionStatus.className =
// // //             "status online";

// // //     } else {

// // //         connectionStatus.textContent =
// // //             "● Çevrim dışı - Kayıtlı veriler görüntüleniyor.";

// // //         connectionStatus.className =
// // //             "status offline";

// // //     }

// // // }

// // // window.addEventListener(
// // //     "online",
// // //     updateConnectionStatus
// // // );

// // // window.addEventListener(
// // //     "offline",
// // //     updateConnectionStatus
// // // );

// // // updateConnectionStatus();
// // // const installBtn =
// // //     document.getElementById("installBtn");

// // // let deferredPrompt = null;

// // // window.addEventListener(
// // //     "beforeinstallprompt",
// // //     function (event) {

// // //         event.preventDefault();

// // //         deferredPrompt = event;

// // //         installBtn.hidden = false;

// // //     }
// // // );

// // // installBtn.addEventListener("click", async function () {

// // //     if (!deferredPrompt) {
// // //         return;
// // //     }

// // //     await deferredPrompt.prompt();

// // //     const result = await deferredPrompt.userChoice;

// // //     if (result.outcome === "accepted") {

// // //         console.log("Kullanıcı yüklemeyi kabul etti.");

// // //     } else {

// // //         console.log("Kullanıcı yüklemeyi reddetti.");

// // //     }

// // //     deferredPrompt = null;

// // //     installBtn.hidden = true;

// // // });

// // // window.addEventListener("appinstalled", function () {

// // //     installBtn.hidden = true;

// // //     deferredPrompt = null;

// // //     console.log("SmartShop uygulaması yüklendi.");

// // // });
// // const API_URL = "https://dummyjson.com/products?limit=20";

// // const productList = document.getElementById("productList");
// // const searchInput = document.getElementById("searchInput");
// // const message = document.getElementById("message");
// // const refreshBtn = document.getElementById("refreshBtn");

// // const detailView = document.getElementById("detailView");
// // const productDetail = document.getElementById("productDetail");
// // const backBtn = document.getElementById("backBtn");

// // let products = [];

// // async function fetchProducts() {

// //     message.textContent = "Ürünler yükleniyor...";
// //     refreshBtn.disabled = true;

// //     try {

// //         const response = await fetch(API_URL);

// //         if (!response.ok) {
// //             throw new Error("API bağlantı hatası");
// //         }

// //         const data = await response.json();

// //         products = data.products;

// //         renderProducts(products);

// //         message.textContent =
// //             `${products.length} ürün yüklendi.`;

// //     } catch (error) {

// //         console.error(error);

// //         message.textContent =
// //             "Ürünler yüklenemedi. İnternet bağlantınızı kontrol ediniz.";

// //     } finally {

// //         refreshBtn.disabled = false;

// //     }

// // }

// // function renderProducts(productArray) {

// //     productList.replaceChildren();

// //     if (productArray.length === 0) {

// //         message.textContent = "Ürün bulunamadı.";

// //         return;

// //     }

// //     productArray.forEach(function (product) {

// //         const card = document.createElement("article");

// //         card.className = "product-card";

// //         const image = document.createElement("img");

// //         image.src = product.thumbnail;
// //         image.alt = product.title;

// //         const title = document.createElement("h3");

// //         title.textContent = product.title;

// //         const category = document.createElement("span");

// //         category.className = "category";
// //         category.textContent = product.category;

// //         const price = document.createElement("p");

// //         price.className = "price";
// //         price.textContent = `$${product.price.toFixed(2)}`;

// //         const button = document.createElement("button");

// //         button.textContent = "İncele";

// //         button.addEventListener("click", function () {

// //             showProductDetail(product.id);

// //         });

// //         card.append(image, title, category, price, button);

// //         productList.appendChild(card);

// //     });

// // }

// // searchInput.addEventListener("input", function () {

// //     const searchText = searchInput.value
// //         .trim()
// //         .toLocaleLowerCase("tr-TR");

// //     const filteredProducts = products.filter(function (product) {

// //         return product.title
// //             .toLocaleLowerCase("tr-TR")
// //             .includes(searchText);

// //     });

// //     message.textContent =
// //         `${filteredProducts.length} ürün bulundu.`;

// //     renderProducts(filteredProducts);

// // });

// // function showProductDetail(productId) {

// //     const product = products.find(function (item) {

// //         return item.id === productId;

// //     });

// //     if (!product) {
// //         return;
// //     }

// //     productList.hidden = true;
// //     detailView.hidden = false;

// //     document.querySelector(".search-area").hidden = true;

// //     message.hidden = true;

// //     productDetail.replaceChildren();

// //     const image = document.createElement("img");
// //     image.src = product.thumbnail;
// //     image.alt = product.title;

// //     const title = document.createElement("h2");
// //     title.textContent = product.title;

// //     const price = document.createElement("p");
// //     price.className = "price";
// //     price.textContent = `$${product.price.toFixed(2)}`;

// //     const description = document.createElement("p");
// //     description.textContent = product.description;

// //     const category = document.createElement("p");
// //     category.className = "category";
// //     category.textContent = `Kategori: ${product.category}`;

// //     const rating = document.createElement("p");
// //     rating.textContent = `Puan: ${product.rating} / 5`;

// //     const stock = document.createElement("p");
// //     stock.textContent = `Stok: ${product.stock}`;

// //     productDetail.append(
// //         image,
// //         title,
// //         price,
// //         description,
// //         category,
// //         rating,
// //         stock
// //     );

// //     window.scrollTo(0, 0);

// // }

// // backBtn.addEventListener("click", function () {

// //     detailView.hidden = true;
// //     productList.hidden = false;

// //     document.querySelector(".search-area").hidden = false;

// //     message.hidden = false;

// // });

// // refreshBtn.addEventListener("click", function () {

// //     searchInput.value = "";

// //     fetchProducts();

// // });

// // if ("serviceWorker" in navigator) {

// //     window.addEventListener("load", async function () {

// //         try {

// //             const registration =
// //                 await navigator.serviceWorker.register("./sw.js");

// //             console.log(
// //                 "Service Worker kaydedildi:",
// //                 registration.scope
// //             );

// //         } catch (error) {

// //             console.error(
// //                 "Service Worker kayıt hatası:",
// //                 error
// //             );

// //         }

// //     });

// // }

// // const connectionStatus =
// //     document.getElementById("connectionStatus");

// // function updateConnectionStatus() {

// //     if (navigator.onLine) {

// //         connectionStatus.textContent =
// //             "● Çevrim içi";

// //         connectionStatus.className =
// //             "status online";

// //     } else {

// //         connectionStatus.textContent =
// //             "● Çevrim dışı - Kayıtlı veriler görüntüleniyor.";

// //         connectionStatus.className =
// //             "status offline";

// //     }

// // }

// // window.addEventListener(
// //     "online",
// //     updateConnectionStatus
// // );

// // window.addEventListener(
// //     "offline",
// //     updateConnectionStatus
// // );

// // updateConnectionStatus();

// // const installBtn =
// //     document.getElementById("installBtn");

// // let deferredPrompt = null;

// // window.addEventListener(
// //     "beforeinstallprompt",
// //     function (event) {

// //         event.preventDefault();

// //         deferredPrompt = event;

// //         installBtn.hidden = false;

// //     }
// // );

// // installBtn.addEventListener("click", async function () {

// //     if (!deferredPrompt) {
// //         return;
// //     }

// //     await deferredPrompt.prompt();

// //     const result = await deferredPrompt.userChoice;

// //     if (result.outcome === "accepted") {

// //         console.log("Kullanıcı yüklemeyi kabul etti.");

// //     } else {

// //         console.log("Kullanıcı yüklemeyi reddetti.");

// //     }

// //     deferredPrompt = null;

// //     installBtn.hidden = true;

// // });

// // window.addEventListener("appinstalled", function () {

// //     installBtn.hidden = true;

// //     deferredPrompt = null;

// //     console.log("SmartShop uygulaması yüklendi.");

// // });

// // fetchProducts();
// const API_URL = "https://dummyjson.com/products?limit=20";

// const productList = document.getElementById("productList");
// const searchInput = document.getElementById("searchInput");
// const message = document.getElementById("message");
// const refreshBtn = document.getElementById("refreshBtn");

// const detailView = document.getElementById("detailView");
// const productDetail = document.getElementById("productDetail");
// const backBtn = document.getElementById("backBtn");

// let products = [];

// async function fetchProducts() {

//     message.textContent = "Ürünler yükleniyor...";
//     refreshBtn.disabled = true;

//     try {

//         const response = await fetch(API_URL);

//         if (!response.ok) {
//             throw new Error("API bağlantı hatası");
//         }

//         const data = await response.json();

//         products = data.products;

//         renderProducts(products);

//         message.textContent =
//             `${products.length} ürün yüklendi.`;

//     } catch (error) {

//         console.error(error);

//         message.textContent =
//             "Ürünler yüklenemedi. İnternet bağlantınızı kontrol ediniz.";

//     } finally {

//         refreshBtn.disabled = false;

//     }

// }


// function renderProducts(productArray) {

//     productList.replaceChildren();

//     if (productArray.length === 0) {

//         message.textContent = "Ürün bulunamadı.";

//         return;

//     }

//     productArray.forEach(function (product) {

//         const card = document.createElement("article");

//         card.className = "product-card";

//         const image = document.createElement("img");

//         image.src = product.thumbnail;
//         image.alt = product.title;

//         const title = document.createElement("h3");

//         title.textContent = product.title;

//         const category = document.createElement("span");

//         category.className = "category";
//         category.textContent = product.category;

//         const price = document.createElement("p");

//         price.className = "price";
//         price.textContent = `$${product.price.toFixed(2)}`;

//         const button = document.createElement("button");

//         button.textContent = "İncele";

//         button.addEventListener("click", function () {

//             showProductDetail(product.id);

//         });

//         card.append(image, title, category, price, button);

//         productList.appendChild(card);

//     });

// }


// searchInput.addEventListener("input", function () {

//     const searchText = searchInput.value
//         .trim()
//         .toLocaleLowerCase("tr-TR");

//     const filteredProducts = products.filter(function (product) {

//         return product.title
//             .toLocaleLowerCase("tr-TR")
//             .includes(searchText);

//     });

//     message.textContent =
//         `${filteredProducts.length} ürün bulundu.`;

//     renderProducts(filteredProducts);

// });

// function showProductDetail(productId) {

//     const product = products.find(function (item) {

//         return item.id === productId;

//     });

//     if (!product) {
//         return;
//     }

//     productList.hidden = true;
//     detailView.hidden = false;

//     document.querySelector(".search-area").hidden = true;

//     message.hidden = true;

//     productDetail.replaceChildren();

//     const image = document.createElement("img");
//     image.src = product.thumbnail;
//     image.alt = product.title;

//     const title = document.createElement("h2");
//     title.textContent = product.title;

//     const price = document.createElement("p");
//     price.className = "price";
//     price.textContent = `$${product.price.toFixed(2)}`;

//     const description = document.createElement("p");
//     description.textContent = product.description;

//     const category = document.createElement("p");
//     category.textContent = `Kategori: ${product.category}`;

//     const rating = document.createElement("p");
//     rating.textContent = `Puan: ${product.rating} / 5`;

//     const stock = document.createElement("p");
//     stock.textContent = `Stok: ${product.stock}`;

//     productDetail.append(
//         image,
//         title,
//         price,
//         description,
//         category,
//         rating,
//         stock
//     );

//     window.scrollTo(0, 0);

// }

// backBtn.addEventListener("click", function () {

//     detailView.hidden = true;
//     productList.hidden = false;

//     document.querySelector(".search-area").hidden = false;

//     message.hidden = false;

// });

// refreshBtn.addEventListener("click", function () {

//     searchInput.value = "";

//     fetchProducts();

// });
// if ("serviceWorker" in navigator) {

//     window.addEventListener("load", async function () {

//         try {

//             const registration =
//                 await navigator.serviceWorker.register("./sw.js");

//             console.log(
//                 "Service Worker kaydedildi:",
//                 registration.scope
//             );

//         } catch (error) {

//             console.error(
//                 "Service Worker kayıt hatası:",
//                 error
//             );

//         }

//     });

// }
// const connectionStatus =
//     document.getElementById("connectionStatus");

// function updateConnectionStatus() {

//     if (navigator.onLine) {

//         connectionStatus.textContent =
//             "● Çevrim içi";

//         connectionStatus.className =
//             "status online";

//     } else {

//         connectionStatus.textContent =
//             "● Çevrim dışı - Kayıtlı veriler görüntüleniyor.";

//         connectionStatus.className =
//             "status offline";

//     }

// }

// window.addEventListener(
//     "online",
//     updateConnectionStatus
// );

// window.addEventListener(
//     "offline",
//     updateConnectionStatus
// );

// updateConnectionStatus();
// const installBtn =
//     document.getElementById("installBtn");

// let deferredPrompt = null;

// window.addEventListener(
//     "beforeinstallprompt",
//     function (event) {

//         event.preventDefault();

//         deferredPrompt = event;

//         installBtn.hidden = false;

//     }
// );

// installBtn.addEventListener("click", async function () {

//     if (!deferredPrompt) {
//         return;
//     }

//     await deferredPrompt.prompt();

//     const result = await deferredPrompt.userChoice;

//     if (result.outcome === "accepted") {

//         console.log("Kullanıcı yüklemeyi kabul etti.");

//     } else {

//         console.log("Kullanıcı yüklemeyi reddetti.");

//     }

//     deferredPrompt = null;

//     installBtn.hidden = true;

// });

// window.addEventListener("appinstalled", function () {

//     installBtn.hidden = true;

//     deferredPrompt = null;

//     console.log("SmartShop uygulaması yüklendi.");

// });
const API_URL = "https://dummyjson.com/products?limit=20";
const FAVORITES_KEY = "smartshop_favorites";
const THEME_KEY = "smartshop_theme";

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");
const message = document.getElementById("message");
const refreshBtn = document.getElementById("refreshBtn");
const themeBtn = document.getElementById("themeBtn");

const detailView = document.getElementById("detailView");
const productDetail = document.getElementById("productDetail");
const backBtn = document.getElementById("backBtn");

let products = [];
let favorites = loadFavorites();

// --- Görev 3: Favori Ürünler (localStorage + JSON) ---
function loadFavorites() {
    try {
        const saved = localStorage.getItem(FAVORITES_KEY);
        const parsed = saved ? JSON.parse(saved) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.warn("Favoriler okunamadı:", error);
        return [];
    }
}

function saveFavorites() {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function isFavorite(productId) {
    return favorites.includes(productId);
}

function toggleFavorite(productId) {
    if (isFavorite(productId)) {
        favorites = favorites.filter(function (id) {
            return id !== productId;
        });
    } else {
        favorites.push(productId);
    }
    saveFavorites();
    applyFiltersAndSort();
}

// --- Görev 4: Koyu Tema (CSS değişkenleri + classList.toggle + localStorage) ---
function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);
    themeBtn.textContent = isDark ? "☀️ Açık Tema" : "🌙 Koyu Tema";
}

function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(savedTheme);
}

themeBtn.addEventListener("click", function () {
    const isDarkNow = document.body.classList.toggle("dark");
    const nextTheme = isDarkNow ? "dark" : "light";
    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
});

// --- Görev 1: Kategori Seçim Kutusunu Doldurma (Set + map) ---
function populateCategories(productArray) {
    const uniqueCategories = new Set(
        productArray.map(function (product) {
            return product.category;
        })
    );

    const currentSelection = categorySelect.value;
    categorySelect.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "Tüm Kategoriler";
    categorySelect.appendChild(allOption);

    uniqueCategories.forEach(function (categoryName) {
        const option = document.createElement("option");
        option.value = categoryName;
        option.textContent = categoryName;
        categorySelect.appendChild(option);
    });

    if ([...uniqueCategories].includes(currentSelection)) {
        categorySelect.value = currentSelection;
    } else {
        categorySelect.value = "all";
    }
}

// --- Görev 1 & 2: Filtreleme ve Fiyata Göre Sıralama ---
function applyFiltersAndSort() {
    const searchText = searchInput.value
        .trim()
        .toLocaleLowerCase("tr-TR");
    const selectedCategory = categorySelect.value;
    const sortOrder = sortSelect.value;

    const filtered = products.filter(function (product) {
        const matchesSearch = product.title
            .toLocaleLowerCase("tr-TR")
            .includes(searchText);
        const matchesCategory =
            selectedCategory === "all" || product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const sorted = [...filtered].sort(function (a, b) {
        if (sortOrder === "price-asc") {
            return a.price - b.price;
        }
        if (sortOrder === "price-desc") {
            return b.price - a.price;
        }
        return 0;
    });

    message.textContent = `${sorted.length} ürün gösteriliyor (Favori: ${favorites.length}).`;
    renderProducts(sorted);
}

async function fetchProducts() {
    message.textContent = "Ürünler yükleniyor...";
    refreshBtn.disabled = true;

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("API bağlantı hatası");
        }

        const data = await response.json();

        products = data.products;
        populateCategories(products);
        applyFiltersAndSort();
    } catch (error) {
        console.error(error);

        message.textContent =
            "Ürünler yüklenemedi. İnternet bağlantınızı kontrol ediniz.";
    } finally {
        refreshBtn.disabled = false;
    }
}

function renderProducts(productArray) {
    productList.replaceChildren();

    if (productArray.length === 0) {
        message.textContent = "Ürün bulunamadı.";
        return;
    }

    productArray.forEach(function (product) {
        const card = document.createElement("article");
        card.className = "product-card";

        const favBtn = document.createElement("button");
        favBtn.type = "button";
        const favActive = isFavorite(product.id);
        favBtn.className = favActive ? "fav-btn active" : "fav-btn";
        favBtn.textContent = favActive ? "★ Favoride" : "☆ Favori";
        favBtn.setAttribute(
            "aria-label",
            favActive
                ? `${product.title} favorilerden çıkar`
                : `${product.title} favorilere ekle`
        );
        favBtn.addEventListener("click", function () {
            toggleFavorite(product.id);
        });

        const image = document.createElement("img");
        image.src = product.thumbnail;
        image.alt = product.title;

        const title = document.createElement("h3");
        title.textContent = product.title;

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = `$${product.price.toFixed(2)}`;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "İncele";
        button.addEventListener("click", function () {
            showProductDetail(product.id);
        });

        card.append(favBtn, image, title, category, price, button);
        productList.appendChild(card);
    });
}

searchInput.addEventListener("input", applyFiltersAndSort);
categorySelect.addEventListener("change", applyFiltersAndSort);
sortSelect.addEventListener("change", applyFiltersAndSort);

function showProductDetail(productId) {
    const product = products.find(function (item) {
        return item.id === productId;
    });

    if (!product) {
        return;
    }

    productList.hidden = true;
    detailView.hidden = false;

    document.querySelector(".search-area").hidden = true;
    message.hidden = true;

    productDetail.replaceChildren();

    const image = document.createElement("img");
    image.src = product.thumbnail;
    image.alt = product.title;

    const title = document.createElement("h2");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `$${product.price.toFixed(2)}`;

    const description = document.createElement("p");
    description.textContent = product.description;

    const category = document.createElement("p");
    category.className = "category";
    category.textContent = `Kategori: ${product.category}`;

    const rating = document.createElement("p");
    rating.textContent = `Puan: ${product.rating} / 5`;

    const stock = document.createElement("p");
    stock.textContent = `Stok: ${product.stock}`;

    productDetail.append(
        image,
        title,
        price,
        description,
        category,
        rating,
        stock
    );

    window.scrollTo(0, 0);
}

backBtn.addEventListener("click", function () {
    detailView.hidden = true;
    productList.hidden = false;

    document.querySelector(".search-area").hidden = false;
    message.hidden = false;
});

refreshBtn.addEventListener("click", function () {
    searchInput.value = "";
    categorySelect.value = "all";
    sortSelect.value = "default";
    fetchProducts();
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", async function () {
        try {
            const registration =
                await navigator.serviceWorker.register("./sw.js");

            console.log(
                "Service Worker kaydedildi:",
                registration.scope
            );
        } catch (error) {
            console.error(
                "Service Worker kayıt hatası:",
                error
            );
        }
    });
}

const connectionStatus =
    document.getElementById("connectionStatus");

function updateConnectionStatus() {
    if (navigator.onLine) {
        connectionStatus.textContent =
            "● Çevrim içi";

        connectionStatus.className =
            "status online";
    } else {
        connectionStatus.textContent =
            "● Çevrim dışı - Kayıtlı veriler görüntüleniyor.";

        connectionStatus.className =
            "status offline";
    }
}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

updateConnectionStatus();

const installBtn =
    document.getElementById("installBtn");

let deferredPrompt = null;

window.addEventListener(
    "beforeinstallprompt",
    function (event) {
        event.preventDefault();
        deferredPrompt = event;
        installBtn.hidden = false;
    }
);

installBtn.addEventListener("click", async function () {
    if (!deferredPrompt) {
        return;
    }

    await deferredPrompt.prompt();

    const result = await deferredPrompt.userChoice;

    if (result.outcome === "accepted") {
        console.log("Kullanıcı yüklemeyi kabul etti.");
    } else {
        console.log("Kullanıcı yüklemeyi reddetti.");
    }

    deferredPrompt = null;
    installBtn.hidden = true;
});

window.addEventListener("appinstalled", function () {
    installBtn.hidden = true;
    deferredPrompt = null;
    console.log("SmartShop uygulaması yüklendi.");
});

initTheme();
fetchProducts();