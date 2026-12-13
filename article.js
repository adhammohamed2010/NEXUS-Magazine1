
const params = new URLSearchParams(window.location.search);

const articleId = params.get("id");
const category = params.get("category");

const categoryNames = {
    technology: "التكنولوجيا",
    science: "العلوم",
    culture: "الثقافة"
};

const titleElement = document.getElementById("articleTitle");
const categoryElement = document.getElementById("articleCategory");
const descriptionElement = document.getElementById("articleDescription");
const contentElement = document.getElementById("articleContent");

// المقالات المضافة من لوحة التحكم
let savedArticles = [];

try {
    savedArticles = JSON.parse(
        localStorage.getItem("nexusArticles") || "[]"
    );
} catch (error) {
    savedArticles = [];
}

// لو المقال مضاف من لوحة التحكم
if (articleId) {

    const article = savedArticles.find(function (item) {
        return String(item.id) === articleId;
    });

    if (article) {
        categoryElement.textContent =
            categoryNames[article.category] || "عام";

        titleElement.textContent = article.title;
        descriptionElement.textContent = article.description;

        contentElement.replaceChildren();

        if (article.image) {
            const image = document.createElement("img");
            image.src = article.image;
            image.alt = article.title;
            image.className = "article-detail-image";
            contentElement.appendChild(image);
        }


const articleText = document.createElement("div");
articleText.className = "article-full-content";

// عرض المحتوى الكامل للمقال
articleText.textContent = article.content || article.description;

// الحفاظ على فواصل الأسطر
articleText.style.whiteSpace = "pre-line";

contentElement.appendChild(articleText);


    } else {
        titleElement.textContent = "المقال غير موجود";
    }

// المقالات الأصلية
} else {

    const articlesData = {
        technology: {
            category: "التكنولوجيا",
            title: "كيف يغير الذكاء الاصطناعي مستقبلنا؟",
            description: "اكتشف تأثير التقنيات الحديثة على حياتنا اليومية.",
            content: `
                <h2>ما هو الذكاء الاصطناعي؟</h2>
                <p>
                    الذكاء الاصطناعي هو أحد أهم التطورات التكنولوجية الحديثة،
                    ويساعد أجهزة الكمبيوتر على تنفيذ مهام متنوعة.
                </p>

                <h2>تأثيره على حياتنا</h2>
                <p>
                    أصبح الذكاء الاصطناعي موجوداً في مجالات كثيرة مثل
                    التعليم والطب والصناعة.
                </p>
            `
        },

        science: {
            category: "العلوم",
            title: "رحلة الاكتشافات العلمية",
            description: "تعرف على أبرز الابتكارات والاكتشافات الجديدة.",
            content: `
                <h2>أهمية الاكتشافات العلمية</h2>
                <p>
                    ساعدت الاكتشافات العلمية الإنسان على فهم العالم
                    وتطوير طرق جديدة لحل المشكلات.
                </p>
            `
        },

        culture: {
            category: "الثقافة",
            title: "الثقافة في العصر الرقمي",
            description: "كيف غير الإنترنت طريقة تبادل المعرفة؟",
            content: `
                <h2>الثقافة والإنترنت</h2>
                <p>
                    ساعد الإنترنت على انتشار المعرفة والثقافة
                    وجعل الوصول إلى المعلومات أسهل.
                </p>
            `
        }
    };

    const article = articlesData[category];

    if (article) {
        // زيادة عدد قراءات المقال
article.views = (article.views || 0) + 1;

localStorage.setItem(
    "nexusArticles",
    JSON.stringify(savedArticles)
);
        categoryElement.textContent = article.category;
        titleElement.textContent = article.title;
        descriptionElement.textContent = article.description;
        contentElement.innerHTML = article.content;
    } else {
        titleElement.textContent = "المقال غير موجود";
    }
}

// =====================================
// NEXUS ARTICLE RATING SYSTEM
// =====================================

const ratingStars = document.getElementById("ratingStars");
const averageRating = document.getElementById("averageRating");
const ratingCount = document.getElementById("ratingCount");
const ratingMessage = document.getElementById("ratingMessage");

// تحديد المقال الحالي
const currentArticleId = articleId
    ? articleId
    : "default-" + category;

// تحميل التقييمات
function getRatings() {
    try {
        return JSON.parse(
            localStorage.getItem("nexusRatings") || "{}"
        );
    } catch (error) {
        return {};
    }
}

let allRatings = getRatings();

// إنشاء قائمة تقييمات المقال
if (!allRatings[currentArticleId]) {
    allRatings[currentArticleId] = [];
}

// حساب المتوسط وعدد التقييمات
function updateRatingDisplay() {

    const ratings = allRatings[currentArticleId];

    const total = ratings.reduce(
        (sum, rating) => sum + rating,
        0
    );

    const average = ratings.length
        ? (total / ratings.length).toFixed(1)
        : "0.0";

    averageRating.textContent = average;
    ratingCount.textContent = ratings.length + " تقييم";

    ratingStars.querySelectorAll("button").forEach(button => {

        const value = Number(button.dataset.rating);

        button.style.color =
            value <= Math.round(Number(average))
                ? "#f5b301"
                : "#cbd5e1";
    });
}

// تسجيل تقييم جديد
ratingStars.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function () {

        const selectedRating = Number(button.dataset.rating);

        allRatings[currentArticleId].push(selectedRating);

        localStorage.setItem(
            "nexusRatings",
            JSON.stringify(allRatings)
        );

        ratingMessage.textContent =
            "شكرًا لك! تم تسجيل تقييمك بنجاح.";

        updateRatingDisplay();
    });
});

// عرض التقييمات عند فتح المقال
updateRatingDisplay();
