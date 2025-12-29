// دوال JavaScript خاصة بصفحة تفاصيل المنتج

/**
 * دالة لتحديد المقاس (Size Selector)
 * تزيل فئة النشاط من جميع الأزرار وتضيفها للزر الذي تم النقر عليه.
 * @param {HTMLElement} clickedButton - الزر الذي تم النقر عليه.
 */
function selectSize(clickedButton) {
    // 1. إزالة فئة 'active' من جميع الأزرار داخل حاوية size-selector
    document.querySelectorAll('.size-selector .size-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // 2. إضافة فئة 'active' للزر الذي تم النقر عليه
    clickedButton.classList.add('active');
    
    console.log("تم اختيار المقاس:", clickedButton.textContent);
}


/**
 * دالة لتعديل الكمية (Quantity Selector)
 * تزيد أو تنقص الكمية المعروضة على الشاشة.
 * @param {number} delta - القيمة المراد إضافتها (-1 للنقصان، 1 للزيادة).
 */
function updateQuantity(delta) {
    const qtyDisplay = document.getElementById('qty-display');
    let currentQty = parseInt(qtyDisplay.textContent);
    
    // حساب الكمية الجديدة
    let newQty = currentQty + delta;
    
    // التحقق من أن الكمية لا تقل عن 1
    if (newQty < 1) {
        newQty = 1;
    }
    
    // تحديث القيمة المعروضة
    qtyDisplay.textContent = newQty;
    
    console.log("الكمية الحالية:", newQty);
}

// ملاحظة: دالة toggleFavorite موجودة في ملف script.js العام (المربوط أيضاً)