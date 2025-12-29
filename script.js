// === دوال القائمة الجانبية (Sidebar) ===
function openSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("overlay").style.display = "block";
}

function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("overlay").style.display = "none";
}


// === دوال Modal خيارات البحث (Search Modal) ===
function openSearchModal() {
    document.getElementById("search-modal").style.display = "flex";
}

function closeSearchModal(event) {
    const modal = document.getElementById('search-modal');
    // الإغلاق يتم فقط عند النقر على الخلفية (event.target === modal) أو إذا تم استدعاؤها بدون حدث.
    if (event === undefined || event.target === modal) {
        modal.style.display = "none";
    }
}


// === دالة تبديل المفضلة (Favorite Toggle) ===
function toggleFavorite(iconElement) {
    // 1. تبديل الصنف الذي يحدد لون وشكل القلب (CSS)
    iconElement.classList.toggle('is-favorited');

    // 2. تبديل أيقونات Font Awesome (far <-> fas)
    if (iconElement.classList.contains('is-favorited')) {
        // تم التفضيل للتو: تغيير القلب من فارغ (far) إلى ممتلئ (fas)
        iconElement.classList.remove('far');
        iconElement.classList.add('fas');
        
        console.log("تمت إضافة المنتج إلى المفضلة."); 
    } else {
        // تم الإزالة للتو: تغيير القلب من ممتلئ (fas) إلى فارغ (far)
        iconElement.classList.remove('fas');
        iconElement.classList.add('far');
        
        console.log("تمت إزالة المنتج من المفضلة.");
    }
}


// === دوال نظام الإعلانات المتحرك (Hero Slider) ===
const SLIDE_INTERVAL = 5000; // 5 ثواني
let currentSlide = 0;
let sliderInterval;
let sliderItems;
let paginationDotsContainer;

function initializeSlider() {
    sliderItems = document.querySelectorAll('.slider-item');
    paginationDotsContainer = document.getElementById('pagination-dots');

    if (sliderItems.length > 0) {
        // 1. إنشاء نقاط التنقل
        createDots();
        
        // 2. تطبيق الخلفيات بناءً على البيانات (data-background)
        sliderItems.forEach(item => {
            const bgUrl = item.getAttribute('data-background');
            if (bgUrl) {
                item.style.backgroundImage = `url('${bgUrl}')`;
            }
        });

        // 3. بدء الحركة التلقائية
        startSlider();
        
        // 4. تعيين الإعلان النشط الأولي (يجب أن يبدأ من الإعلان الأول في المصفوفة)
        updateSlider(0); 
    }
}

function createDots() {
    paginationDotsContainer.innerHTML = '';
    sliderItems.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        dot.addEventListener('click', () => {
            updateSlider(index);
            resetInterval();
        });
        paginationDotsContainer.appendChild(dot);
    });
}

function updateSlider(index) {
    if (index >= sliderItems.length) {
        index = 0; // العودة للبداية بعد الإعلان الأخير
    } else if (index < 0) {
        index = sliderItems.length - 1; // العودة للنهاية قبل الإعلان الأول
    }
    
    currentSlide = index;
    const offset = -currentSlide * 100;
    document.getElementById('hero-slider').style.transform = `translateX(${offset}%)`;

    // تحديث النقاط النشطة
    const dots = paginationDotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function nextSlide() {
    updateSlider(currentSlide + 1);
}

function startSlider() {
    sliderInterval = setInterval(nextSlide, SLIDE_INTERVAL);
}

function resetInterval() {
    clearInterval(sliderInterval);
    startSlider();
}


// === معالجة أحداث اللمس والنقر (Events Handling) ===
document.addEventListener('DOMContentLoaded', () => {
    // تشغيل نظام الإعلانات المتحرك عند تحميل الصفحة
    initializeSlider(); 
    
    const sidebar = document.getElementById('sidebar');
    const content = document.querySelector('.content'); 
    let startX = 0;
    let endX = 0;

    // استجابة للمس (للـ Sidebar)
    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });

    document.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diff = endX - startX;

        // إغلاق Sidebar بالسحب لليسار
        if (diff < -50 && sidebar.classList.contains('open')) {
            closeSidebar();
        } 
        // فتح Sidebar بالسحب لليمين من طرف الشاشة
        else if (diff > 50 && startX < 50 && !sidebar.classList.contains('open')) {
             openSidebar();
        }
    });

    // إغلاق Sidebar أو Modal عند النقر على محتوى الصفحة الرئيسية
    content.addEventListener('click', () => {
        if (sidebar.classList.contains('open')) {
            closeSidebar();
        }
        if (document.getElementById('search-modal').style.display === 'flex') {
            closeSearchModal();
        }
    });


    function logoutUser(event) {
    // لمنع أي إجراء افتراضي للرابط (مثل التمرير للأعلى)
    if (event) {
        event.preventDefault(); 
    }
    
    // إزالة علامات تسجيل الدخول
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('showLoginToast');

    // التوجيه إلى صفحة تسجيل الدخول
    // نستخدم replace لضمان عدم تمكن المستخدم من العودة إلى الصفحة الرئيسية بزر الرجوع
    window.location.replace('login.html');
}



    // === دالة جديدة لعرض إشعار النجاح ===
function showLoginSuccessToast() {
    // 1. التحقق من وجود العلامة
    const showToast = localStorage.getItem('showLoginToast');
    const toastElement = document.getElementById('toast-notification');

    if (showToast === 'true' && toastElement) {
        // 2. عرض الإشعار
        toastElement.classList.add('show');
        
        // 3. إزالة العلامة لتجنب عرضه مرة أخرى عند تحديث الصفحة
        localStorage.removeItem('showLoginToast');

        // 4. إخفاء الإشعار بعد 3 ثواني
        setTimeout(() => {
            toastElement.classList.remove('show');
        }, 3000); // 3000ms = 3 ثواني
    }
}

// === استدعاء الدالة عند تحميل الصفحة ===
document.addEventListener('DOMContentLoaded', () => {
    // ... (كود تهيئة الـ Slider و باقي الأحداث) ...
    
    // استدعاء دالة الإشعار
    showLoginSuccessToast();
});
});