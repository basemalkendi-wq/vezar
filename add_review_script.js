document.addEventListener('DOMContentLoaded', () => {
    const starContainer = document.getElementById('rating-input-stars');
    const stars = starContainer.querySelectorAll('.rating-star');
    const ratingInput = document.getElementById('selected-rating');
    let currentRating = 0;

    // دالة لتحديث مظهر النجوم بناءً على التقييم المختار
    function updateStarDisplay(rating) {
        stars.forEach(star => {
            const starValue = parseInt(star.getAttribute('data-rating'));
            if (starValue <= rating) {
                star.classList.remove('far');
                star.classList.add('fas', 'active-star'); // fas للنجمة الممتلئة
            } else {
                star.classList.remove('fas', 'active-star');
                star.classList.add('far'); // far للنجمة الفارغة
            }
        });
    }

    // إضافة مستمعي الأحداث لكل نجمة
    stars.forEach(star => {
        // عند النقر (تحديد التقييم)
        star.addEventListener('click', () => {
            currentRating = parseInt(star.getAttribute('data-rating'));
            ratingInput.value = currentRating;
            updateStarDisplay(currentRating);
            console.log("تم تعيين التقييم:", currentRating);
        });

        // عند مرور المؤشر (تأثير Hover)
        star.addEventListener('mouseover', () => {
            const hoverRating = parseInt(star.getAttribute('data-rating'));
            updateStarDisplay(hoverRating);
        });

        // عند إزالة المؤشر (العودة للتقييم المحدد)
        star.addEventListener('mouseout', () => {
            updateStarDisplay(currentRating);
        });
    });

    // ملاحظة: لتمكين زر رفع الصور، لا تنس إضافة الـ onclick في HTML:
    // onclick="document.getElementById('file-upload').click()"
});