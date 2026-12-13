
// =====================================
// NEXUS MAGAZINE - MAIN SCRIPT
// =====================================

// أسماء التصنيفات
const categoryNames = {
    technology: "التكنولوجيا",
    science: "العلوم",
    culture: "الثقافة"
};

// قراءة المقالات المحفوظة بأمان
function getSavedArticles() {
    try {
        return JSON.parse(
            localStorage.getItem("nexusArticles") || "[]"
        );
    } catch (error) {
        return [];
    }
}

// =====================================
// الصفحة الرئيسية: البحث والتصنيفات
// =====================================

const searchInput = document.getElementById("searchInput");
const articlesContainer = document.querySelector(".article-grid");
const categoryButtons = document.querySelectorAll(".category-btn");

if (searchInput && articlesContainer) {

    let savedArticles = getSavedArticles();
    let selectedCategory = "all";

    // إضافة المقالات المحفوظة إلى الصفحة الرئيسية
    savedArticles.forEach(function (article) {

        const card = document.createElement("article");
        card.className = "article-card";
        card.dataset.category = article.category;

        if (article.image) {
            const image = document.createElement("img");
            image.src = article.image;
            image.alt = article.title;
            card.appendChild(image);
        }

        const category = document.createElement("span");
        category.textContent =
            categoryNames[article.category] || "عام";

        const title = document.createElement("h3");
        title.textContent = article.title;

        const description = document.createElement("p");
        description.textContent = article.description;

        card.append(category, title, description);

        card.addEventListener("click", function () {
            window.location.href =
                "article.html?id=" + encodeURIComponent(article.id);
        });

        articlesContainer.appendChild(card);
    });

    // إنشاء رسالة عدم وجود نتائج
    const noResults = document.createElement("p");
    noResults.className = "no-results";
    noResults.textContent = "لم يتم العثور على مقالات مطابقة لبحثك.";
    noResults.style.display = "none";

    articlesContainer.insertAdjacentElement("afterend", noResults);

    // البحث والتصفية
    function filterArticles() {

        const searchText = searchInput.value
            .trim()
            .toLowerCase();

        const allArticles =
            articlesContainer.querySelectorAll(".article-card");

        let visibleCount = 0;

        allArticles.forEach(function (article) {

            const title =
                article.querySelector("h3")?.textContent.toLowerCase() || "";

            const description =
                article.querySelector("p")?.textContent.toLowerCase() || "";

            const matchesSearch =
                title.includes(searchText) ||
                description.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                article.dataset.category === selectedCategory;

            const shouldShow =
                matchesSearch && matchesCategory;

            article.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                visibleCount++;
            }
        });

        noResults.style.display =
            visibleCount === 0 ? "block" : "none";
    }

    // البحث أثناء الكتابة
    searchInput.addEventListener("input", filterArticles);

    // أزرار التصنيفات
    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            selectedCategory = button.dataset.category;

            filterArticles();
        });
    });

    filterArticles();
}

// =====================================
// لوحة التحكم: إدارة المقالات
// =====================================

const articleForm = document.getElementById("articleForm");
const adminArticles = document.getElementById("adminArticles");

if (articleForm && adminArticles) {

    let savedArticles = getSavedArticles();

    // حفظ المقالات
    function saveArticles() {
        localStorage.setItem(
            "nexusArticles",
            JSON.stringify(savedArticles)
        );
    }

    // عرض المقالات في لوحة التحكم
    function displayArticles() {

        adminArticles.replaceChildren();

        if (savedArticles.length === 0) {
            adminArticles.textContent =
                "لا توجد مقالات مضافة حتى الآن.";
            return;
        }

        savedArticles.forEach(function (article) {

            const card = document.createElement("div");
            card.className = "admin-article";

            const title = document.createElement("h3");
            title.textContent = article.title;

            const category = document.createElement("p");
            category.textContent =
                "التصنيف: " +
                (categoryNames[article.category] || "عام");

            const description = document.createElement("p");
            description.textContent = article.description;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "حذف المقال";

            deleteButton.addEventListener("click", function () {

                savedArticles = savedArticles.filter(function (item) {
                    return item.id !== article.id;
                });

                saveArticles();
                displayArticles();
            });

            card.append(
                title,
                category,
                description,
                deleteButton
            );

            adminArticles.appendChild(card);
        });
    }

    // إضافة مقال جديد
    articleForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title =
            document.getElementById("title").value.trim();

        const category =
            document.getElementById("category").value;

        const description =
            document.getElementById("description").value.trim();

        const image =
            document.getElementById("image").value.trim();

        const newArticle = {
            id: Date.now(),
            title: title,
            category: category,
            description: description,
            image: image
        };

        savedArticles.push(newArticle);

        saveArticles();
        displayArticles();

        articleForm.reset();

        alert("تمت إضافة المقال بنجاح!");
    });

    displayArticles();
}

// =====================================
// MOST READ ARTICLES
// =====================================

const mostReadContainer = document.getElementById("mostReadArticles");

if (mostReadContainer) {

    const mostReadArticles = getSavedArticles()
        .filter(article => article.views > 0)
        .sort((a, b) => b.views - a.views)
        .slice(0, 3);

    if (mostReadArticles.length === 0) {

        mostReadContainer.textContent =
            "لا توجد مقالات مقروءة حتى الآن.";

    } else {

        mostReadArticles.forEach(function (article) {

            const card = document.createElement("div");
            card.className = "most-read-card";

            if (article.image) {
                const image = document.createElement("img");
                image.src = article.image;
                image.alt = article.title;
                card.appendChild(image);
            }

            const title = document.createElement("h3");
            title.textContent = article.title;

            const views = document.createElement("p");
            views.textContent = "👁 " + article.views + " قراءة";

            card.append(title, views);

            card.addEventListener("click", function () {
                window.location.href =
                    "article.html?id=" + encodeURIComponent(article.id);
            });

            mostReadContainer.appendChild(card);
        });
    }
}

// =====================================
// NEXUS VISITOR COUNTER
// =====================================

let visitors = Number(
    localStorage.getItem("nexusVisitors") || 0
);

visitors++;

localStorage.setItem("nexusVisitors", visitors);

const visitorCount = document.getElementById("visitorCount");

if (visitorCount) {
    visitorCount.textContent = visitors.toLocaleString("en-US");
}