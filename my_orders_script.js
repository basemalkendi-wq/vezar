// دالة لتبديل التبويبات (الطلبات الحالية / السابقة)
function switchTab(clickedElement, targetTabId) {
    const tabBar = clickedElement.closest('.orders-tab-bar');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // 1. إزالة حالة النشاط من جميع أزرار التبويب
    tabBar.querySelectorAll('.tab-item').forEach(item => {
        item.classList.remove('active');
    });

    // 2. إضافة حالة النشاط إلى الزر الذي تم النقر عليه
    clickedElement.classList.add('active');

    // 3. إخفاء جميع محتويات التبويبات وتبديل المحتوى ببطء
    tabContents.forEach(content => {
        if (content.id === targetTabId) {
            // إظهار المحتوى الجديد
            content.style.opacity = '0';
            content.style.display = 'block';
            setTimeout(() => {
                content.style.opacity = '1';
            }, 50); // تأخير بسيط لبدء حركة الشفافية
        } else {
            // إخفاء المحتوى القديم
            content.style.opacity = '0';
            setTimeout(() => {
                content.style.display = 'none';
            }, 400); // إخفاء بعد انتهاء حركة الشفافية (يجب أن يطابق زمن الـ transition في CSS)
        }
    });
}