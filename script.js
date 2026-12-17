// الوصول إلى النموذج وعنصر رسالة التنبيه باستخدام DOM
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// عند الضغط على زر الإرسال
contactForm.addEventListener("submit", function (event) {
    // منع إعادة تحميل الصفحة الافتراضي
    event.preventDefault();

    // جلب القيم المدخلة وإزالة المسافات الزائدة
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // التحقق من عدم ترك أي حقل فارغاً
    if (name === "" || email === "" || subject === "" || message === "") {
        formMessage.textContent = "يرجى ملء جميع الحقول قبل الإرسال.";
        formMessage.style.color = "red";
    } else {
        formMessage.textContent = "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.";
        formMessage.style.color = "green";
        // تصفير حقول النموذج بعد الإرسال الناجح
        contactForm.reset();
    }
});