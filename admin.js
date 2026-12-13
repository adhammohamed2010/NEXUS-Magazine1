
const articleForm = document.getElementById("articleForm");
const adminArticles = document.getElementById("adminArticles");

// تحميل المقالات المحفوظة
let savedArticles = [];

try {
    savedArticles = JSON.parse(
        localStorage.getItem("nexusArticles") || "[]"
    );
} catch (error) {
    savedArticles = [];
}

// أسماء التصنيفات
const categoryNames = {
    technology: "التكنولوجيا",
    science: "العلوم",
    culture: "الثقافة"
};

// وضع التعديل
let editingArticleId = null;

// أزرار النموذج
const submitButton = articleForm.querySelector('button[type="submit"]');

const cancelButton = document.createElement("button");
cancelButton.type = "button";
cancelButton.textContent = "إلغاء التعديل";
cancelButton.style.display = "none";
cancelButton.className = "cancel-edit-button";

submitButton.insertAdjacentElement("afterend", cancelButton);

// حفظ المقالات
function saveArticles() {
    localStorage.setItem(
        "nexusArticles",
        JSON.stringify(savedArticles)
    );
}

// عرض المقالات
function displayArticles() {
    updateStatistics();
    adminArticles.replaceChildren();

// تحديث إحصائيات لوحة التحكم
function updateStatistics() {

    document.getElementById("totalArticles").textContent =
        savedArticles.length;

    document.getElementById("technologyCount").textContent =
        savedArticles.filter(article =>
            article.category === "technology"
        ).length;

    document.getElementById("scienceCount").textContent =
        savedArticles.filter(article =>
            article.category === "science"
        ).length;

    document.getElementById("cultureCount").textContent =
        savedArticles.filter(article =>
            article.category === "culture"
        ).length;
}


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

        // زر التعديل
        const editButton = document.createElement("button");
        editButton.textContent = "تعديل المقال";
        editButton.className = "edit-article-button";

        editButton.addEventListener("click", function () {

            editingArticleId = article.id;

            document.getElementById("title").value =
                article.title || "";

            document.getElementById("category").value =
                article.category || "technology";

            document.getElementById("description").value =
                article.description || "";

            document.getElementById("content").value =
                article.content || "";

            document.getElementById("image").value =
                article.image || "";

            submitButton.textContent = "حفظ التعديلات";
            cancelButton.style.display = "block";

            articleForm.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

        // زر الحذف
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "حذف المقال";

        deleteButton.addEventListener("click", function () {

            if (!confirm("هل أنت متأكد من حذف هذا المقال؟")) {
                return;
            }

            savedArticles = savedArticles.filter(function (item) {
                return item.id !== article.id;
            });

            if (editingArticleId === article.id) {
                resetForm();
            }

            saveArticles();
            displayArticles();
        });

        card.append(
            title,
            category,
            description,
            editButton,
            deleteButton
        );

        adminArticles.appendChild(card);
    });
}

// إعادة النموذج لوضع الإضافة
function resetForm() {
    editingArticleId = null;
    articleForm.reset();

    submitButton.textContent = "إضافة المقال";
    cancelButton.style.display = "none";
}

// إلغاء التعديل
cancelButton.addEventListener("click", resetForm);

// إضافة أو تعديل مقال
articleForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title =
        document.getElementById("title").value.trim();

    const category =
        document.getElementById("category").value;

    const description =
        document.getElementById("description").value.trim();

    const content =
        document.getElementById("content").value.trim();

    const image =
        document.getElementById("image").value.trim();

    if (editingArticleId !== null) {

        const articleIndex = savedArticles.findIndex(function (item) {
            return item.id === editingArticleId;
        });

        if (articleIndex !== -1) {

            savedArticles[articleIndex] = {
                ...savedArticles[articleIndex],
                title: title,
                category: category,
                description: description,
                content: content,
                image: image
            };
        }

        saveArticles();
        resetForm();
        displayArticles();

        alert("تم تعديل المقال بنجاح!");

    } else {

        const newArticle = {
            id: Date.now(),
            title: title,
            category: category,
            description: description,
            content: content,
            image: image
        };

        savedArticles.push(newArticle);

        saveArticles();
        resetForm();
        displayArticles();

        alert("تمت إضافة المقال بنجاح!");
    }
});

// عرض المقالات عند فتح الصفحة
displayArticles();
