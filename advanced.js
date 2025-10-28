// ===== الوظائف المتقدمة لنظام الكلية =====

// بيانات الإشعارات
const notificationsData = [
    {
        id: 1,
        title: 'موعد الاختبار النصفي',
        message: 'تذكير: الاختبار النصفي لمادة مقدمة في علوم الحاسب يوم الثلاثاء القادم',
        time: 'منذ ساعة',
        read: false,
        type: 'warning'
    },
    {
        id: 2,
        title: 'تم نشر درجات الواجب',
        message: 'تم نشر درجات الواجب الثالث لمادة هياكل البيانات',
        time: 'منذ 3 ساعات',
        read: true,
        type: 'info'
    },
    {
        id: 3,
        title: 'فتح باب التسجيل',
        message: 'تم فتح باب التسجيل للفصل الدراسي القادم',
        time: 'منذ يوم',
        read: true,
        type: 'success'
    }
];

// بيانات التقويم الأكاديمي
const calendarData = [
    {
        id: 1,
        title: 'بداية الفصل الدراسي',
        date: '2023-09-03',
        type: 'academic'
    },
    {
        id: 2,
        title: 'الاختبارات النصفية',
        date: '2023-10-15',
        endDate: '2023-10-26',
        type: 'exam'
    },
    {
        id: 3,
        title: 'إجازة منتصف الفصل',
        date: '2023-10-27',
        endDate: '2023-11-04',
        type: 'holiday'
    },
    {
        id: 4,
        title: 'آخر موعد لحذف مقرر',
        date: '2023-11-15',
        type: 'deadline'
    },
    {
        id: 5,
        title: 'الاختبارات النهائية',
        date: '2023-12-10',
        endDate: '2023-12-21',
        type: 'exam'
    },
    {
        id: 6,
        title: 'إجازة نهاية الفصل',
        date: '2023-12-22',
        endDate: '2024-01-20',
        type: 'holiday'
    }
];

// تهيئة الوظائف المتقدمة
document.addEventListener('DOMContentLoaded', function() {
    setupAdvancedFeatures();
});

// إعداد الوظائف المتقدمة
function setupAdvancedFeatures() {
    // تهيئة الإشعارات
    initNotifications();
    
    // تهيئة حاسبة المعدل
    initGPACalculator();
    
    // تهيئة نظام البحث
    initSearchSystem();
    
    // تهيئة التقويم الأكاديمي
    initAcademicCalendar();
}

// ===== نظام الإشعارات =====
function initNotifications() {
    // تحديث عدد الإشعارات غير المقروءة
    updateUnreadNotificationsCount();
    
    // إضافة مستمع لزر الإشعارات
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', toggleNotificationsPanel);
    }
    
    // تحميل قائمة الإشعارات
    loadNotifications();
}

// تحديث عدد الإشعارات غير المقروءة
function updateUnreadNotificationsCount() {
    const unreadCount = notificationsData.filter(notification => !notification.read).length;
    const countBadge = document.querySelector('.notification-count');
    
    if (countBadge) {
        countBadge.textContent = unreadCount;
        countBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
}

// تبديل لوحة الإشعارات
function toggleNotificationsPanel() {
    const panel = document.querySelector('.notifications-panel');
    if (panel) {
        panel.classList.toggle('active');
        
        // تحديث حالة القراءة عند فتح اللوحة
        if (panel.classList.contains('active')) {
            markAllNotificationsAsRead();
        }
    }
}

// تحميل قائمة الإشعارات
function loadNotifications() {
    const notificationsList = document.querySelector('.notifications-list');
    if (notificationsList) {
        notificationsList.innerHTML = '';
        
        if (notificationsData.length === 0) {
            notificationsList.innerHTML = '<div class="empty-state">لا توجد إشعارات</div>';
            return;
        }
        
        notificationsData.forEach(notification => {
            const unreadClass = notification.read ? '' : 'unread';
            let typeIcon = 'info-circle';
            let typeClass = 'info';
            
            switch (notification.type) {
                case 'warning':
                    typeIcon = 'exclamation-triangle';
                    typeClass = 'warning';
                    break;
                case 'success':
                    typeIcon = 'check-circle';
                    typeClass = 'success';
                    break;
                case 'error':
                    typeIcon = 'times-circle';
                    typeClass = 'error';
                    break;
            }
            
            notificationsList.innerHTML += `
                <div class="notification-item ${unreadClass}" data-id="${notification.id}">
                    <div class="notification-icon ${typeClass}">
                        <i class="fas fa-${typeIcon}"></i>
                    </div>
                    <div class="notification-content">
                        <div class="notification-title">${notification.title}</div>
                        <div class="notification-message">${notification.message}</div>
                        <div class="notification-time">${notification.time}</div>
                    </div>
                </div>
            `;
        });
        
        // إضافة مستمعي الأحداث للإشعارات
        const notificationItems = document.querySelectorAll('.notification-item');
        notificationItems.forEach(item => {
            item.addEventListener('click', function() {
                const notificationId = parseInt(this.getAttribute('data-id'));
                markNotificationAsRead(notificationId);
                this.classList.remove('unread');
            });
        });
    }
}

// تحديد إشعار كمقروء
function markNotificationAsRead(notificationId) {
    const index = notificationsData.findIndex(notification => notification.id === notificationId);
    if (index !== -1) {
        notificationsData[index].read = true;
        updateUnreadNotificationsCount();
    }
}

// تحديد جميع الإشعارات كمقروءة
function markAllNotificationsAsRead() {
    notificationsData.forEach(notification => {
        notification.read = true;
    });
    
    updateUnreadNotificationsCount();
    
    // تحديث العرض
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach(item => {
        item.classList.remove('unread');
    });
}

// ===== حاسبة المعدل =====
function initGPACalculator() {
    // إضافة مستمع لزر حساب المعدل
    const calculateBtn = document.getElementById('calculate-gpa');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateGPA);
    }
    
    // إضافة مستمع لزر إضافة مقرر
    const addCourseBtn = document.getElementById('add-course');
    if (addCourseBtn) {
        addCourseBtn.addEventListener('click', addCourseToCalculator);
    }
}

// إضافة مقرر إلى حاسبة المعدل
function addCourseToCalculator() {
    const coursesContainer = document.querySelector('.calculator-courses');
    if (coursesContainer) {
        const courseIndex = coursesContainer.querySelectorAll('.calculator-course').length + 1;
        
        coursesContainer.innerHTML += `
            <div class="calculator-course">
                <div class="course-row">
                    <div class="form-group">
                        <label>اسم المقرر ${courseIndex}</label>
                        <input type="text" placeholder="اسم المقرر">
                    </div>
                    <div class="form-group">
                        <label>الساعات المعتمدة</label>
                        <select class="course-credits">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3" selected>3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>الدرجة</label>
                        <select class="course-grade">
                            <option value="4.0">A+</option>
                            <option value="4.0">A</option>
                            <option value="3.5">B+</option>
                            <option value="3.0">B</option>
                            <option value="2.5">C+</option>
                            <option value="2.0">C</option>
                            <option value="1.5">D+</option>
                            <option value="1.0">D</option>
                            <option value="0.0">F</option>
                        </select>
                    </div>
                    <button class="remove-course" onclick="removeCourse(this)">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `;
    }
}

// إزالة مقرر من حاسبة المعدل
function removeCourse(button) {
    const courseElement = button.closest('.calculator-course');
    if (courseElement) {
        courseElement.remove();
    }
}

// حساب المعدل
function calculateGPA() {
    const courses = document.querySelectorAll('.calculator-course');
    let totalCredits = 0;
    let totalPoints = 0;
    
    courses.forEach(course => {
        const credits = parseFloat(course.querySelector('.course-credits').value);
        const grade = parseFloat(course.querySelector('.course-grade').value);
        
        totalCredits += credits;
        totalPoints += credits * grade;
    });
    
    let gpa = 0;
    if (totalCredits > 0) {
        gpa = totalPoints / totalCredits;
    }
    
    // عرض النتيجة
    const resultElement = document.getElementById('gpa-result');
    if (resultElement) {
        resultElement.textContent = gpa.toFixed(2);
        resultElement.parentElement.style.display = 'block';
    }
}

// ===== نظام البحث =====
function initSearchSystem() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('focus', showSearchResults);
        searchInput.addEventListener('blur', function() {
            // تأخير إخفاء نتائج البحث للسماح بالنقر عليها
            setTimeout(hideSearchResults, 200);
        });
    }
}

// معالجة البحث
function handleSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm.length < 2) {
        hideSearchResults();
        return;
    }
    
    // البحث في المقررات
    const coursesResults = coursesData.filter(course => 
        course.name.toLowerCase().includes(searchTerm) || 
        course.code.toLowerCase().includes(searchTerm)
    );
    
    // عرض نتائج البحث
    displaySearchResults(coursesResults, searchTerm);
}

// عرض نتائج البحث
function displaySearchResults(courses, searchTerm) {
    const resultsContainer = document.querySelector('.search-results');
    if (resultsContainer) {
        resultsContainer.innerHTML = '';
        
        if (courses.length === 0 && searchTerm.length >= 2) {
            resultsContainer.innerHTML = '<div class="empty-search">لا توجد نتائج مطابقة</div>';
            showSearchResults();
            return;
        }
        
        courses.forEach(course => {
            resultsContainer.innerHTML += `
                <div class="search-result-item" data-id="${course.id}">
                    <div class="result-icon" style="background-color: ${course.color}">
                        <i class="fas fa-book"></i>
                    </div>
                    <div class="result-details">
                        <div class="result-title">${course.name}</div>
                        <div class="result-subtitle">${course.code} - ${course.instructor}</div>
                    </div>
                </div>
            `;
        });
        
        // إضافة مستمعي الأحداث لنتائج البحث
        const resultItems = document.querySelectorAll('.search-result-item');
        resultItems.forEach(item => {
            item.addEventListener('click', function() {
                const courseId = this.getAttribute('data-id');
                navigateToCourse(courseId);
            });
        });
        
        showSearchResults();
    }
}

// عرض نتائج البحث
function showSearchResults() {
    const resultsContainer = document.querySelector('.search-results');
    if (resultsContainer && resultsContainer.innerHTML !== '') {
        resultsContainer.style.display = 'block';
    }
}

// إخفاء نتائج البحث
function hideSearchResults() {
    const resultsContainer = document.querySelector('.search-results');
    if (resultsContainer) {
        resultsContainer.style.display = 'none';
    }
}

// الانتقال إلى مقرر
function navigateToCourse(courseId) {
    // الانتقال إلى قسم المقررات
    navigateTo('courses');
    
    // تمييز المقرر المطلوب
    setTimeout(() => {
        const courseCard = document.querySelector(`.course-card[data-id="${courseId}"]`);
        if (courseCard) {
            courseCard.scrollIntoView({ behavior: 'smooth' });
            courseCard.classList.add('highlight');
            
            // إزالة التمييز بعد فترة
            setTimeout(() => {
                courseCard.classList.remove('highlight');
            }, 2000);
        }
    }, 300);
}

// ===== التقويم الأكاديمي =====
function initAcademicCalendar() {
    // تحميل التقويم الأكاديمي
    loadAcademicCalendar();
    
    // إضافة مستمعي الأحداث للتقويم
    const calendarTab = document.querySelector('.tab-btn[data-tab="calendar"]');
    if (calendarTab) {
        calendarTab.addEventListener('click', function() {
            loadAcademicCalendar();
        });
    }
}

// تحميل التقويم الأكاديمي
function loadAcademicCalendar() {
    const calendarContainer = document.querySelector('.calendar-container');
    if (calendarContainer) {
        calendarContainer.innerHTML = '';
        
        // إنشاء عناصر التقويم
        calendarData.forEach(event => {
            let typeClass = '';
            let typeIcon = '';
            
            switch (event.type) {
                case 'academic':
                    typeClass = 'academic';
                    typeIcon = 'graduation-cap';
                    break;
                case 'exam':
                    typeClass = 'exam';
                    typeIcon = 'file-alt';
                    break;
                case 'holiday':
                    typeClass = 'holiday';
                    typeIcon = 'umbrella-beach';
                    break;
                case 'deadline':
                    typeClass = 'deadline';
                    typeIcon = 'clock';
                    break;
            }
            
            // تنسيق التاريخ
            const startDate = new Date(event.date);
            const formattedStartDate = formatDate(startDate);
            
            let dateRange = formattedStartDate;
            if (event.endDate) {
                const endDate = new Date(event.endDate);
                const formattedEndDate = formatDate(endDate);
                dateRange += ` - ${formattedEndDate}`;
            }
            
            calendarContainer.innerHTML += `
                <div class="calendar-event ${typeClass}">
                    <div class="event-icon">
                        <i class="fas fa-${typeIcon}"></i>
                    </div>
                    <div class="event-details">
                        <div class="event-title">${event.title}</div>
                        <div class="event-date">${dateRange}</div>
                    </div>
                </div>
            `;
        });
    }
}

// تنسيق التاريخ
function formatDate(date) {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    
    // تحويل أسماء الأشهر إلى العربية
    const arabicMonths = [
        'يناير', 'فبراير', 'مارس', 'إبريل', 'مايو', 'يونيو',
        'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    
    return `${day} ${arabicMonths[month - 1]} ${year}`;
}

// ===== وظائف متنوعة =====
// تحويل الدرجة إلى تقدير
function gradeToLetter(score) {
    if (score >= 95) return 'A+';
    if (score >= 90) return 'A';
    if (score >= 85) return 'B+';
    if (score >= 80) return 'B';
    if (score >= 75) return 'C+';
    if (score >= 70) return 'C';
    if (score >= 65) return 'D+';
    if (score >= 60) return 'D';
    return 'F';
}

// تحويل التقدير إلى نقاط
function letterToPoints(grade) {
    switch (grade) {
        case 'A+': return 4.0;
        case 'A': return 4.0;
        case 'B+': return 3.5;
        case 'B': return 3.0;
        case 'C+': return 2.5;
        case 'C': return 2.0;
        case 'D+': return 1.5;
        case 'D': return 1.0;
        default: return 0.0;
    }
}

// تنسيق التاريخ والوقت
function formatDateTime(date) {
    const now = new Date();
    const messageDate = new Date(date);
    
    // نفس اليوم
    if (now.toDateString() === messageDate.toDateString()) {
        return 'اليوم ' + messageDate.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    }
    
    // الأمس
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (yesterday.toDateString() === messageDate.toDateString()) {
        return 'أمس ' + messageDate.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    }
    
    // هذا الأسبوع
    const daysAgo = Math.floor((now - messageDate) / (1000 * 60 * 60 * 24));
    if (daysAgo < 7) {
        return 'منذ ' + daysAgo + ' أيام';
    }
    
    // تاريخ كامل
    return messageDate.toLocaleDateString('ar-SA', { day: 'numeric', month: 'long', year: 'numeric' });
}

// تحميل الوضع المظلم
document.addEventListener('DOMContentLoaded', function() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
});