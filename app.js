// ===== البيانات الافتراضية =====
// بيانات المقررات
const coursesData = [
    {
        id: 'CS101',
        name: 'مقدمة في علوم الحاسب',
        code: 'CS101',
        instructor: 'د. أحمد محمد',
        credits: 3,
        schedule: 'الأحد والثلاثاء 10:00 - 11:30',
        room: 'قاعة 305',
        registered: true,
        color: '#3f51b5'
    },
    {
        id: 'MATH201',
        name: 'رياضيات متقدمة',
        code: 'MATH201',
        instructor: 'د. سارة علي',
        credits: 4,
        schedule: 'الاثنين والأربعاء 9:00 - 10:30',
        room: 'قاعة 201',
        registered: true,
        color: '#f44336'
    },
    {
        id: 'ENG102',
        name: 'لغة إنجليزية متقدمة',
        code: 'ENG102',
        instructor: 'د. محمد خالد',
        credits: 2,
        schedule: 'الخميس 12:00 - 2:00',
        room: 'قاعة 105',
        registered: true,
        color: '#4caf50'
    },
    {
        id: 'CS205',
        name: 'هياكل البيانات',
        code: 'CS205',
        instructor: 'د. فاطمة أحمد',
        credits: 3,
        schedule: 'الأحد والثلاثاء 1:00 - 2:30',
        room: 'معمل 3',
        registered: true,
        color: '#ff9800'
    },
    {
        id: 'SE301',
        name: 'هندسة البرمجيات',
        code: 'SE301',
        instructor: 'د. خالد محمود',
        credits: 3,
        schedule: 'الاثنين والأربعاء 11:00 - 12:30',
        room: 'قاعة 401',
        registered: false,
        color: '#9c27b0'
    },
    {
        id: 'CS310',
        name: 'الذكاء الاصطناعي',
        code: 'CS310',
        instructor: 'د. عمر حسن',
        credits: 3,
        schedule: 'الثلاثاء والخميس 3:00 - 4:30',
        room: 'معمل 5',
        registered: false,
        color: '#00bcd4'
    }
];

// بيانات الدرجات
const gradesData = {
    semester: 'الفصل الدراسي الأول 2023-2024',
    gpa: 3.75,
    totalCredits: 16,
    completedCredits: 12,
    courses: [
        {
            id: 'CS101',
            name: 'مقدمة في علوم الحاسب',
            credits: 3,
            midterm: 90,
            assignments: 85,
            final: 92,
            total: 90,
            grade: 'A',
            points: 4.0
        },
        {
            id: 'MATH201',
            name: 'رياضيات متقدمة',
            credits: 4,
            midterm: 85,
            assignments: 90,
            final: 88,
            total: 88,
            grade: 'B+',
            points: 3.5
        },
        {
            id: 'ENG102',
            name: 'لغة إنجليزية متقدمة',
            credits: 2,
            midterm: 95,
            assignments: 92,
            final: 94,
            total: 94,
            grade: 'A',
            points: 4.0
        },
        {
            id: 'CS205',
            name: 'هياكل البيانات',
            credits: 3,
            midterm: 82,
            assignments: 88,
            final: 85,
            total: 85,
            grade: 'B',
            points: 3.0
        }
    ]
};

// بيانات الحضور والغياب
const attendanceData = {
    overallPercentage: 92,
    courses: [
        {
            id: 'CS101',
            name: 'مقدمة في علوم الحاسب',
            total: 24,
            attended: 22,
            percentage: 92,
            status: 'جيد',
            absences: [
                { date: '15 أكتوبر 2023', day: '15', month: 'أكتوبر', reason: 'غير مبرر' },
                { date: '29 نوفمبر 2023', day: '29', month: 'نوفمبر', reason: 'مرض (مبرر)' }
            ]
        },
        {
            id: 'MATH201',
            name: 'رياضيات متقدمة',
            total: 24,
            attended: 20,
            percentage: 83,
            status: 'تحذير',
            absences: [
                { date: '10 أكتوبر 2023', day: '10', month: 'أكتوبر', reason: 'غير مبرر' },
                { date: '24 أكتوبر 2023', day: '24', month: 'أكتوبر', reason: 'غير مبرر' },
                { date: '14 نوفمبر 2023', day: '14', month: 'نوفمبر', reason: 'غير مبرر' },
                { date: '5 ديسمبر 2023', day: '5', month: 'ديسمبر', reason: 'مرض (مبرر)' }
            ]
        },
        {
            id: 'ENG102',
            name: 'لغة إنجليزية متقدمة',
            total: 12,
            attended: 12,
            percentage: 100,
            status: 'ممتاز',
            absences: []
        },
        {
            id: 'CS205',
            name: 'هياكل البيانات',
            total: 24,
            attended: 23,
            percentage: 96,
            status: 'ممتاز',
            absences: [
                { date: '20 نوفمبر 2023', day: '20', month: 'نوفمبر', reason: 'مرض (مبرر)' }
            ]
        }
    ]
};

// بيانات الجدول الدراسي
const scheduleData = {
    days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
    timeSlots: [
        { time: '8:00 - 9:30', slots: [null, null, null, null, null] },
        { time: '9:30 - 11:00', slots: [null, 'MATH201', null, 'MATH201', null] },
        { time: '11:00 - 12:30', slots: ['CS101', null, 'CS101', null, null] },
        { time: '12:30 - 1:00', slots: ['break', 'break', 'break', 'break', 'break'] },
        { time: '1:00 - 2:30', slots: [null, null, 'CS205', null, 'ENG102'] },
        { time: '2:30 - 4:00', slots: ['CS205', null, null, null, 'ENG102'] }
    ]
};

// بيانات الرسائل
const messagesData = {
    inbox: [
        {
            id: 1,
            sender: 'د. أحمد محمد',
            avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
            subject: 'تذكير بموعد الاختبار النصفي',
            preview: 'أود تذكيركم بأن الاختبار النصفي لمادة مقدمة في علوم الحاسب سيكون يوم الثلاثاء القادم...',
            time: '10:30 ص',
            date: 'اليوم',
            read: false,
            content: `
                <p>السلام عليكم ورحمة الله وبركاته،</p>
                <p>أود تذكيركم بأن الاختبار النصفي لمادة مقدمة في علوم الحاسب (CS101) سيكون يوم الثلاثاء القادم الموافق 15 ديسمبر 2023 من الساعة 10:00 صباحاً وحتى 12:00 ظهراً في قاعة 305.</p>
                <p>المواضيع المشمولة في الاختبار:</p>
                <ul>
                    <li>أساسيات البرمجة والخوارزميات</li>
                    <li>هياكل التحكم (الشرطية والتكرارية)</li>
                    <li>المصفوفات والدوال</li>
                    <li>مقدمة في البرمجة الشيئية</li>
                </ul>
                <p>يرجى إحضار بطاقة الطالب والأدوات اللازمة (قلم، آلة حاسبة).</p>
                <p>مع تمنياتي للجميع بالتوفيق،</p>
                <p>د. أحمد محمد<br>أستاذ مادة مقدمة في علوم الحاسب</p>
            `,
            attachments: [
                { name: 'مراجعة_الاختبار_النصفي.pdf', size: '2.4 MB' }
            ]
        },
        {
            id: 2,
            sender: 'إدارة شؤون الطلاب',
            avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
            subject: 'إشعار بفتح باب التسجيل للفصل الدراسي القادم',
            preview: 'نود إعلامكم بأنه سيتم فتح باب التسجيل للفصل الدراسي الثاني للعام الجامعي 2023-2024...',
            time: '2:15 م',
            date: 'أمس',
            read: true,
            content: `
                <p>السلام عليكم ورحمة الله وبركاته،</p>
                <p>نود إعلامكم بأنه سيتم فتح باب التسجيل للفصل الدراسي الثاني للعام الجامعي 2023-2024 اعتباراً من يوم الأحد الموافق 20 ديسمبر 2023 وحتى يوم الخميس الموافق 31 ديسمبر 2023.</p>
                <p>يرجى مراجعة الخطة الدراسية الخاصة بكم والتأكد من المقررات المطلوبة قبل البدء بعملية التسجيل. كما نود التنويه إلى ضرورة تسديد الرسوم الدراسية المستحقة قبل التسجيل.</p>
                <p>للاستفسار يرجى التواصل مع مكتب شؤون الطلاب أو عبر البريد الإلكتروني: students@university.edu</p>
                <p>مع تمنياتنا للجميع بالتوفيق،</p>
                <p>إدارة شؤون الطلاب</p>
            `,
            attachments: [
                { name: 'جدول_المقررات_المتاحة.pdf', size: '1.8 MB' },
                { name: 'تعليمات_التسجيل.pdf', size: '950 KB' }
            ]
        },
        {
            id: 3,
            sender: 'د. فاطمة أحمد',
            avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
            subject: 'تمديد موعد تسليم المشروع',
            preview: 'بناءً على طلب العديد من الطلاب، تقرر تمديد موعد تسليم مشروع مادة هياكل البيانات...',
            time: '4:45 م',
            date: '12 ديسمبر',
            read: true,
            content: `
                <p>السلام عليكم ورحمة الله وبركاته،</p>
                <p>بناءً على طلب العديد من الطلاب، تقرر تمديد موعد تسليم مشروع مادة هياكل البيانات (CS205) حتى يوم الأحد الموافق 20 ديسمبر 2023 الساعة 11:59 مساءً.</p>
                <p>أرجو من الجميع الالتزام بالموعد الجديد، علماً بأنه لن يتم قبول أي مشروع بعد هذا التاريخ.</p>
                <p>للتذكير، يجب أن يتضمن المشروع:</p>
                <ul>
                    <li>التطبيق العملي مع كود المصدر</li>
                    <li>تقرير توثيقي للمشروع</li>
                    <li>عرض تقديمي مختصر</li>
                </ul>
                <p>في حال وجود أي استفسارات، يرجى التواصل معي عبر البريد الإلكتروني.</p>
                <p>مع تمنياتي للجميع بالتوفيق،</p>
                <p>د. فاطمة أحمد<br>أستاذة مادة هياكل البيانات</p>
            `,
            attachments: []
        }
    ],
    sent: [
        {
            id: 4,
            sender: 'أنت',
            recipient: 'د. أحمد محمد',
            avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
            subject: 'استفسار حول مشروع نهاية الفصل',
            preview: 'السلام عليكم د. أحمد، أود الاستفسار عن بعض النقاط المتعلقة بمشروع نهاية الفصل...',
            time: '9:20 ص',
            date: 'أمس',
            content: `
                <p>السلام عليكم ورحمة الله وبركاته د. أحمد،</p>
                <p>أود الاستفسار عن بعض النقاط المتعلقة بمشروع نهاية الفصل لمادة مقدمة في علوم الحاسب:</p>
                <ol>
                    <li>هل يمكن العمل في مجموعات أم يجب أن يكون المشروع فردياً؟</li>
                    <li>هل هناك متطلبات محددة للغة البرمجة المستخدمة؟</li>
                    <li>هل سيتم تخصيص وقت خلال المحاضرات لمناقشة المشروع؟</li>
                </ol>
                <p>شكراً جزيلاً لوقتكم،</p>
                <p>مع خالص التقدير والاحترام،</p>
                <p>[اسم الطالب]<br>الرقم الجامعي: 20230123</p>
            `,
            attachments: []
        }
    ],
    drafts: [
        {
            id: 5,
            recipient: 'د. سارة علي',
            avatar: 'https://randomuser.me/api/portraits/women/5.jpg',
            subject: 'طلب تأجيل الاختبار',
            preview: 'السلام عليكم د. سارة، أكتب إليكم لطلب تأجيل موعد الاختبار القادم نظراً...',
            time: '11:05 ص',
            date: '10 ديسمبر',
            content: `
                <p>السلام عليكم ورحمة الله وبركاته د. سارة،</p>
                <p>أكتب إليكم لطلب تأجيل موعد الاختبار القادم لمادة الرياضيات المتقدمة نظراً لظروف صحية طارئة. لقد تم حجزي في المستشفى يوم أمس، ومن المتوقع أن أبقى تحت الملاحظة الطبية لمدة أسبوع.</p>
                <p>مرفق مع هذه الرسالة التقرير الطبي الذي يوضح حالتي.</p>
                <p>أرجو النظر في طلبي وإفادتي بإمكانية تأجيل الاختبار أو إيجاد حل بديل.</p>
                <p>شاكراً تفهمكم،</p>
                <p>مع خالص التقدير والاحترام،</p>
                <p>[اسم الطالب]<br>الرقم الجامعي: 20230123</p>
            `,
            attachments: [
                { name: 'تقرير_طبي.pdf', size: '1.2 MB' }
            ]
        }
    ]
};

// ===== وظائف التطبيق =====
// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من حالة تسجيل الدخول
    if (isLoggedIn()) {
        showDashboard();
        loadOverview();
    } else {
        showLoginScreen();
    }

    // إضافة مستمعي الأحداث
    setupEventListeners();
});

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // مستمع تسجيل الدخول يُدار عبر auth.js لتفادي التضارب

    // مستمعي التنقل في القائمة الجانبية
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            navigateTo(targetSection);
        });
    });

    // مستمع تبديل الوضع المظلم
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleDarkMode);
    }

    // مستمع القائمة المتنقلة للأجهزة الصغيرة
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }

    // مستمعي أحداث أخرى حسب القسم
    setupSectionEventListeners();
}

// إعداد مستمعي الأحداث الخاصة بكل قسم
function setupSectionEventListeners() {
    // مستمعي قسم الدرجات
    const semesterSelector = document.getElementById('semester-selector');
    if (semesterSelector) {
        semesterSelector.addEventListener('change', function() {
            loadGrades();
        });
    }

    // مستمعي قسم المقررات
    const registerButtons = document.querySelectorAll('.btn-register');
    registerButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseId = this.getAttribute('data-course-id');
            registerCourse(courseId);
        });
    });

    const dropButtons = document.querySelectorAll('.btn-drop');
    dropButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseId = this.getAttribute('data-course-id');
            dropCourse(courseId);
        });
    });

    // مستمعي قسم الرسائل
    const messageTabs = document.querySelectorAll('.tab-btn');
    messageTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabType = this.getAttribute('data-tab');
            switchMessageTab(tabType);
        });
    });

    const messageItems = document.querySelectorAll('.message-preview');
    messageItems.forEach(item => {
        item.addEventListener('click', function() {
            const messageId = this.getAttribute('data-message-id');
            openMessage(messageId);
        });
    });
}

// التحقق من حالة تسجيل الدخول
function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// معالجة تسجيل الدخول
function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // للتبسيط، نقبل أي بيانات تسجيل دخول
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('username', username);
    
    showDashboard();
    loadOverview();
}

// تسجيل الخروج
function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    showLoginScreen();
}

// عرض شاشة تسجيل الدخول
function showLoginScreen() {
    document.getElementById('login-screen').classList.remove('hidden-section');
    document.getElementById('dashboard').classList.add('hidden-section');
}

// عرض لوحة التحكم
function showDashboard() {
    document.getElementById('login-screen').classList.add('hidden-section');
    document.getElementById('dashboard').classList.remove('hidden-section');
    
    // تحديث اسم المستخدم
    const username = localStorage.getItem('username') || 'الطالب';
    document.querySelector('.user-name').textContent = username;
}

// التنقل بين الأقسام
function navigateTo(section) {
    // إخفاء جميع الأقسام
    const sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(s => s.classList.add('hidden-section'));
    
    // إزالة الفئة النشطة من جميع الروابط
    const navLinks = document.querySelectorAll('.main-nav li');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // إظهار القسم المطلوب
    document.getElementById(section).classList.remove('hidden-section');
    
    // تحديد الرابط النشط
    document.querySelector(`.main-nav a[data-section="${section}"]`).parentElement.classList.add('active');
    
    // تحميل بيانات القسم
    loadSectionData(section);
    
    // إغلاق القائمة المتنقلة في الأجهزة الصغيرة
    const sidebar = document.querySelector('.sidebar');
    if (sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
    }
}

// تحميل بيانات القسم
function loadSectionData(section) {
    switch (section) {
        case 'overview':
            loadOverview();
            break;
        case 'grades':
            loadGrades();
            break;
        case 'attendance':
            loadAttendance();
            break;
        case 'schedule':
            loadSchedule();
            break;
        case 'courses':
            loadCourses();
            break;
        case 'messages':
            loadMessages();
            break;
        case 'profile':
            loadProfile();
            break;
    }
}

// تبديل الوضع المظلم
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // تحديث أيقونة الزر
    const themeIcon = document.querySelector('.theme-toggle i');
    if (isDarkMode) {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

// تبديل القائمة المتنقلة للأجهزة الصغيرة
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// ===== وظائف تحميل البيانات =====
// تحميل نظرة عامة
function loadOverview() {
    // تحميل الإحصائيات
    const statsContainer = document.querySelector('.overview-stats');
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-graduation-cap"></i>
                </div>
                <div class="stat-info">
                    <h3>المعدل التراكمي</h3>
                    <div class="stat-value">${gradesData.gpa}</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-book"></i>
                </div>
                <div class="stat-info">
                    <h3>الساعات المعتمدة</h3>
                    <div class="stat-value">${gradesData.totalCredits}</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-user-graduate"></i>
                </div>
                <div class="stat-info">
                    <h3>المقررات المسجلة</h3>
                    <div class="stat-value">${coursesData.filter(course => course.registered).length}</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-calendar-check"></i>
                </div>
                <div class="stat-info">
                    <h3>نسبة الحضور</h3>
                    <div class="stat-value">${attendanceData.overallPercentage}%</div>
                </div>
            </div>
        `;
    }

    // تحميل النشاطات الأخيرة
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        activityList.innerHTML = `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
                <div class="activity-details">
                    <h4>تم تسليم واجب في مادة هياكل البيانات</h4>
                    <p>تم تسليم الواجب رقم 3 بنجاح</p>
                    <div class="activity-time">منذ ساعتين</div>
                </div>
            </div>
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-clipboard-check"></i>
                </div>
                <div class="activity-details">
                    <h4>تم نشر درجات الاختبار النصفي</h4>
                    <p>تم نشر درجات الاختبار النصفي لمادة مقدمة في علوم الحاسب</p>
                    <div class="activity-time">اليوم، 10:30 ص</div>
                </div>
            </div>
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-envelope"></i>
                </div>
                <div class="activity-details">
                    <h4>رسالة جديدة من د. أحمد محمد</h4>
                    <p>تذكير بموعد الاختبار النصفي</p>
                    <div class="activity-time">اليوم، 9:15 ص</div>
                </div>
            </div>
        `;
    }

    // تحميل الأحداث القادمة
    const eventsList = document.querySelector('.events-list');
    if (eventsList) {
        eventsList.innerHTML = `
            <div class="event-item">
                <div class="event-date">
                    <div class="day">15</div>
                    <div class="month">ديسمبر</div>
                </div>
                <div class="event-details">
                    <h4>اختبار نصفي - مقدمة في علوم الحاسب</h4>
                    <p>قاعة 305</p>
                    <div class="event-time">10:00 ص - 12:00 م</div>
                </div>
            </div>
            <div class="event-item">
                <div class="event-date">
                    <div class="day">18</div>
                    <div class="month">ديسمبر</div>
                </div>
                <div class="event-details">
                    <h4>موعد تسليم مشروع - هياكل البيانات</h4>
                    <p>عبر نظام إدارة التعلم</p>
                    <div class="event-time">11:59 م</div>
                </div>
            </div>
            <div class="event-item">
                <div class="event-date">
                    <div class="day">20</div>
                    <div class="month">ديسمبر</div>
                </div>
                <div class="event-details">
                    <h4>بدء التسجيل للفصل الدراسي القادم</h4>
                    <p>عبر بوابة الطالب الإلكترونية</p>
                    <div class="event-time">8:00 ص</div>
                </div>
            </div>
        `;
    }
}

// تحميل الدرجات
function loadGrades() {
    // تحميل ملخص الدرجات
    const gradesSummary = document.querySelector('.grades-summary');
    if (gradesSummary) {
        gradesSummary.innerHTML = `
            <div class="summary-card">
                <h3>المعدل التراكمي</h3>
                <div class="grade-value">${gradesData.gpa}</div>
            </div>
            <div class="summary-card">
                <h3>الساعات المعتمدة</h3>
                <div class="grade-value">${gradesData.totalCredits}</div>
            </div>
            <div class="summary-card">
                <h3>الساعات المكتملة</h3>
                <div class="grade-value">${gradesData.completedCredits}</div>
            </div>
            <div class="summary-card">
                <h3>الفصل الدراسي</h3>
                <div class="grade-value" style="font-size: 1rem;">${gradesData.semester}</div>
            </div>
        `;
    }

    // تحميل جدول الدرجات
    const gradesTable = document.querySelector('.grades-table tbody');
    if (gradesTable) {
        gradesTable.innerHTML = '';
        gradesData.courses.forEach(course => {
            let gradeClass = '';
            switch (course.grade) {
                case 'A+': gradeClass = 'grade-a-plus'; break;
                case 'A': gradeClass = 'grade-a'; break;
                case 'B+': gradeClass = 'grade-b-plus'; break;
                case 'B': gradeClass = 'grade-b'; break;
                case 'C+': gradeClass = 'grade-c-plus'; break;
                case 'C': gradeClass = 'grade-c'; break;
                case 'D': gradeClass = 'grade-d'; break;
                case 'F': gradeClass = 'grade-f'; break;
            }

            gradesTable.innerHTML += `
                <tr>
                    <td>${course.code}</td>
                    <td>${course.name}</td>
                    <td>${course.credits}</td>
                    <td>${course.midterm}</td>
                    <td>${course.assignments}</td>
                    <td>${course.final}</td>
                    <td>${course.total}</td>
                    <td><span class="${gradeClass}">${course.grade}</span></td>
                    <td>${course.points}</td>
                </tr>
            `;
        });
    }

    // تحميل الرسم البياني
    const chartContainer = document.querySelector('.placeholder-chart');
    if (chartContainer) {
        chartContainer.innerHTML = '';
        const grades = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F'];
        const counts = [0, 0, 0, 0, 0, 0, 0, 0];
        
        // حساب عدد كل درجة
        gradesData.courses.forEach(course => {
            const index = grades.indexOf(course.grade);
            if (index !== -1) {
                counts[index]++;
            }
        });
        
        // إنشاء الرسم البياني
        grades.forEach((grade, index) => {
            const count = counts[index];
            const height = count > 0 ? (count / gradesData.courses.length) * 180 : 0;
            chartContainer.innerHTML += `
                <div class="chart-bar" style="height: ${height}px;" data-grade="${grade}"></div>
            `;
        });
        
        // إضافة التسميات
        const chartLabels = document.querySelector('.chart-labels');
        if (chartLabels) {
            chartLabels.innerHTML = '';
            grades.forEach(grade => {
                chartLabels.innerHTML += `<span>${grade}</span>`;
            });
        }
    }
}

// تحميل الحضور والغياب
function loadAttendance() {
    // تحميل ملخص الحضور
    const attendanceSummary = document.querySelector('.attendance-summary');
    if (attendanceSummary) {
        attendanceSummary.innerHTML = `
            <h3>نسبة الحضور الإجمالية: ${attendanceData.overallPercentage}%</h3>
            <div class="attendance-progress">
                <div class="progress-bar" style="width: ${attendanceData.overallPercentage}%">${attendanceData.overallPercentage}%</div>
            </div>
        `;
    }

    // تحميل جدول الحضور
    const attendanceTable = document.querySelector('.attendance-table tbody');
    if (attendanceTable) {
        attendanceTable.innerHTML = '';
        attendanceData.courses.forEach(course => {
            let statusClass = '';
            switch (course.status) {
                case 'ممتاز': statusClass = 'status-good'; break;
                case 'جيد': statusClass = 'status-good'; break;
                case 'تحذير': statusClass = 'status-warning'; break;
                case 'خطر': statusClass = 'status-danger'; break;
            }

            attendanceTable.innerHTML += `
                <tr>
                    <td>${course.id}</td>
                    <td>${course.name}</td>
                    <td>${course.total}</td>
                    <td>${course.attended}</td>
                    <td>
                        <div class="attendance-progress">
                            <div class="progress-bar small" style="width: ${course.percentage}%">${course.percentage}%</div>
                        </div>
                    </td>
                    <td><span class="${statusClass}">${course.status}</span></td>
                </tr>
            `;
        });
    }

    // تحميل تفاصيل الغياب
    const detailsContainer = document.querySelector('.details-container');
    if (detailsContainer) {
        detailsContainer.innerHTML = '';
        attendanceData.courses.forEach(course => {
            let absencesList = '';
            if (course.absences.length > 0) {
                course.absences.forEach(absence => {
                    absencesList += `
                        <div class="absence-item">
                            <div class="absence-date">
                                <div class="day">${absence.day}</div>
                                <div class="month">${absence.month}</div>
                            </div>
                            <div class="absence-info">
                                <p><strong>المحاضرة:</strong> ${course.name}</p>
                                <p><strong>السبب:</strong> ${absence.reason}</p>
                            </div>
                        </div>
                    `;
                });
            } else {
                absencesList = '<p>لا يوجد غياب مسجل لهذه المادة.</p>';
            }

            detailsContainer.innerHTML += `
                <div class="course-attendance">
                    <h4>${course.name} (${course.id})</h4>
                    <div class="absence-list">
                        ${absencesList}
                    </div>
                </div>
            `;
        });
    }
}

// تحميل الجدول الدراسي
function loadSchedule() {
    // تحميل رأس الجدول
    const scheduleHeader = document.querySelector('.schedule-header');
    if (scheduleHeader) {
        scheduleHeader.innerHTML = `
            <div class="time-column">الوقت</div>
        `;
        
        scheduleData.days.forEach(day => {
            scheduleHeader.innerHTML += `<div class="day-column">${day}</div>`;
        });
    }

    // تحميل جسم الجدول
    const scheduleBody = document.querySelector('.schedule-body');
    if (scheduleBody) {
        scheduleBody.innerHTML = '';
        
        scheduleData.timeSlots.forEach(slot => {
            let timeSlotHTML = `
                <div class="time-slot">
                    <div class="time-label">${slot.time}</div>
            `;
            
            slot.slots.forEach(courseId => {
                if (courseId === 'break') {
                    timeSlotHTML += `<div class="day-slot break">استراحة</div>`;
                } else if (courseId) {
                    const course = coursesData.find(c => c.id === courseId);
                    if (course) {
                        timeSlotHTML += `
                            <div class="day-slot">
                                <div class="course-event ${courseId.toLowerCase()}">
                                    <h4>${course.name}</h4>
                                    <p>${course.room}</p>
                                </div>
                            </div>
                        `;
                    } else {
                        timeSlotHTML += `<div class="day-slot"></div>`;
                    }
                } else {
                    timeSlotHTML += `<div class="day-slot"></div>`;
                }
            });
            
            timeSlotHTML += `</div>`;
            scheduleBody.innerHTML += timeSlotHTML;
        });
    }
}

// تحميل المقررات
function loadCourses() {
    // تحميل المقررات المسجلة
    const registeredCourses = document.querySelector('.registered-courses .course-cards');
    if (registeredCourses) {
        registeredCourses.innerHTML = '';
        
        const registered = coursesData.filter(course => course.registered);
        document.querySelector('.registered-courses .course-count').textContent = registered.length;
        
        registered.forEach(course => {
            registeredCourses.innerHTML += `
                <div class="course-card">
                    <div class="course-header" style="background-color: ${course.color};">
                        <h4>${course.code}</h4>
                        <div class="course-actions">
                            <button class="btn-drop" data-course-id="${course.id}">
                                <i class="fas fa-times"></i> حذف
                            </button>
                        </div>
                    </div>
                    <div class="course-body">
                        <h3>${course.name}</h3>
                        <div class="instructor">${course.instructor}</div>
                        <div class="course-details">
                            <span><i class="fas fa-clock"></i> ${course.schedule}</span>
                            <span><i class="fas fa-map-marker-alt"></i> ${course.room}</span>
                            <span><i class="fas fa-graduation-cap"></i> ${course.credits} ساعات</span>
                        </div>
                    </div>
                    <div class="course-footer">
                        <a href="#" class="btn-details">عرض التفاصيل</a>
                    </div>
                </div>
            `;
        });
    }

    // تحميل المقررات المتاحة
    const availableCourses = document.querySelector('.available-courses .course-cards');
    if (availableCourses) {
        availableCourses.innerHTML = '';
        
        const available = coursesData.filter(course => !course.registered);
        document.querySelector('.available-courses .course-count').textContent = available.length;
        
        available.forEach(course => {
            availableCourses.innerHTML += `
                <div class="course-card">
                    <div class="course-header" style="background-color: ${course.color};">
                        <h4>${course.code}</h4>
                        <div class="course-actions">
                            <button class="btn-register" data-course-id="${course.id}">
                                <i class="fas fa-plus"></i> تسجيل
                            </button>
                        </div>
                    </div>
                    <div class="course-body">
                        <h3>${course.name}</h3>
                        <div class="instructor">${course.instructor}</div>
                        <div class="course-details">
                            <span><i class="fas fa-clock"></i> ${course.schedule}</span>
                            <span><i class="fas fa-map-marker-alt"></i> ${course.room}</span>
                            <span><i class="fas fa-graduation-cap"></i> ${course.credits} ساعات</span>
                        </div>
                    </div>
                    <div class="course-footer">
                        <a href="#" class="btn-details">عرض التفاصيل</a>
                    </div>
                </div>
            `;
        });
    }

    // إعادة إعداد مستمعي الأحداث
    const registerButtons = document.querySelectorAll('.btn-register');
    registerButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseId = this.getAttribute('data-course-id');
            registerCourse(courseId);
        });
    });

    const dropButtons = document.querySelectorAll('.btn-drop');
    dropButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseId = this.getAttribute('data-course-id');
            dropCourse(courseId);
        });
    });
}

// تسجيل مقرر
function registerCourse(courseId) {
    // تحديث بيانات المقرر
    const courseIndex = coursesData.findIndex(course => course.id === courseId);
    if (courseIndex !== -1) {
        coursesData[courseIndex].registered = true;
        
        // إعادة تحميل قسم المقررات
        loadCourses();
        
        // عرض رسالة نجاح
        alert(`تم تسجيل المقرر ${coursesData[courseIndex].name} بنجاح.`);
    }
}

// حذف مقرر
function dropCourse(courseId) {
    // تحديث بيانات المقرر
    const courseIndex = coursesData.findIndex(course => course.id === courseId);
    if (courseIndex !== -1) {
        coursesData[courseIndex].registered = false;
        
        // إعادة تحميل قسم المقررات
        loadCourses();
        
        // عرض رسالة نجاح
        alert(`تم حذف المقرر ${coursesData[courseIndex].name} بنجاح.`);
    }
}

// تحميل الملف الشخصي
function loadProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;

    // تحديث معلومات الملف الشخصي
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-id').textContent = `الرقم الجامعي: ${currentUser.id}`;
    document.getElementById('profile-department').textContent = `${currentUser.department} - ${currentUser.level || 'المستوى الثالث'}`;
    document.getElementById('user-avatar').src = currentUser.avatar;
    
    // تحديث الحقول القابلة للتعديل
    document.getElementById('profile-fullname').value = currentUser.name;
    document.getElementById('profile-email').value = currentUser.email || 'mohamed.ahmed@college.edu.sa';
    document.getElementById('profile-phone').value = currentUser.phone || '+966501234567';
    document.getElementById('profile-dept').textContent = currentUser.department;
    document.getElementById('profile-level').textContent = currentUser.level || 'المستوى الثالث';
}

// تبديل وضع التحرير للحقول
function toggleEdit(fieldId) {
    const field = document.getElementById(fieldId);
    const isReadonly = field.hasAttribute('readonly');
    
    if (isReadonly) {
        field.removeAttribute('readonly');
        field.focus();
        field.style.backgroundColor = 'var(--bg-primary)';
    } else {
        field.setAttribute('readonly', true);
        field.style.backgroundColor = 'var(--bg-secondary)';
        // حفظ القيمة الجديدة
        saveFieldValue(fieldId, field.value);
    }
}

// حفظ قيمة الحقل
function saveFieldValue(fieldId, value) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;

    switch(fieldId) {
        case 'profile-fullname':
            currentUser.name = value;
            break;
        case 'profile-email':
            currentUser.email = value;
            break;
        case 'profile-phone':
            currentUser.phone = value;
            break;
    }

    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // إظهار رسالة نجاح
    showNotification('تم حفظ التغييرات بنجاح', 'success');
}

// حفظ الملف الشخصي
function saveProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;

    // جمع البيانات من النموذج
    const fullname = document.getElementById('profile-fullname').value;
    const email = document.getElementById('profile-email').value;
    const phone = document.getElementById('profile-phone').value;

    // تحديث بيانات المستخدم
    currentUser.name = fullname;
    currentUser.email = email;
    currentUser.phone = phone;

    // حفظ في التخزين المحلي
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    // تحديث واجهة المستخدم
    document.getElementById('profile-name').textContent = fullname;
    
    showNotification('تم حفظ الملف الشخصي بنجاح', 'success');
}

// إعادة تعيين الملف الشخصي
function resetProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;

    // إعادة تحميل البيانات الأصلية
    loadProfile();
    
    showNotification('تم إلغاء التغييرات', 'info');
}

// إظهار نافذة تغيير كلمة المرور
function showChangePasswordModal() {
    // إنشاء نافذة منبثقة لتغيير كلمة المرور
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>تغيير كلمة المرور</h3>
                <button class="close-btn" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <form id="change-password-form">
                    <div class="form-group">
                        <label>كلمة المرور الحالية</label>
                        <input type="password" id="current-password" required>
                    </div>
                    <div class="form-group">
                        <label>كلمة المرور الجديدة</label>
                        <input type="password" id="new-password" required>
                    </div>
                    <div class="form-group">
                        <label>تأكيد كلمة المرور الجديدة</label>
                        <input type="password" id="confirm-password" required>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">تغيير كلمة المرور</button>
                        <button type="button" class="btn btn-secondary" onclick="closeModal()">إلغاء</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // إضافة مستمع للنموذج
    document.getElementById('change-password-form').addEventListener('submit', function(e) {
        e.preventDefault();
        changePassword();
    });
}

// تغيير كلمة المرور
function changePassword() {
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // التحقق من كلمة المرور الحالية
    if (currentPassword !== currentUser.password) {
        showNotification('كلمة المرور الحالية غير صحيحة', 'error');
        return;
    }
    
    // التحقق من تطابق كلمة المرور الجديدة
    if (newPassword !== confirmPassword) {
        showNotification('كلمة المرور الجديدة غير متطابقة', 'error');
        return;
    }
    
    // التحقق من قوة كلمة المرور
    if (newPassword.length < 6) {
        showNotification('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
        return;
    }
    
    // تحديث كلمة المرور
    currentUser.password = newPassword;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    closeModal();
    showNotification('تم تغيير كلمة المرور بنجاح', 'success');
}

// إغلاق النافذة المنبثقة
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.remove();
    }
}

// إظهار الإشعارات
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="close-notification" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // إزالة الإشعار تلقائياً بعد 5 ثوان
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// تحميل الرسائل
function loadMessages() {
    // تحميل قائمة الرسائل
    loadMessagesList('inbox');
}

// تحميل قائمة الرسائل حسب النوع
function loadMessagesList(type) {
    const messagesList = document.querySelector('.messages-list');
    if (messagesList) {
        messagesList.innerHTML = '';
        
        // تحديد مجموعة الرسائل المطلوبة
        let messages = [];
        switch (type) {
            case 'inbox':
                messages = messagesData.inbox;
                break;
            case 'sent':
                messages = messagesData.sent;
                break;
            case 'drafts':
                messages = messagesData.drafts;
                break;
        }
        
        // تحديث عدد الرسائل في علامات التبويب
        document.querySelector('.tab-btn[data-tab="inbox"] .count').textContent = messagesData.inbox.length;
        document.querySelector('.tab-btn[data-tab="sent"] .count').textContent = messagesData.sent.length;
        document.querySelector('.tab-btn[data-tab="drafts"] .count').textContent = messagesData.drafts.length;
        
        // تحديد التبويب النشط
        document.querySelectorAll('.tab-btn').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`.tab-btn[data-tab="${type}"]`).classList.add('active');
        
        // إنشاء قائمة الرسائل
        messages.forEach(message => {
            const unreadClass = message.read === false ? 'unread' : '';
            messagesList.innerHTML += `
                <div class="message-preview ${unreadClass}" data-message-id="${message.id}" data-type="${type}">
                    <div class="sender-avatar">
                        <img src="${message.avatar}" alt="صورة المرسل">
                    </div>
                    <div class="message-info">
                        <div class="message-header">
                            <h4>${type === 'sent' ? message.recipient : message.sender}</h4>
                            <div class="message-time">${message.time}</div>
                        </div>
                        <div class="message-subject">${message.subject}</div>
                        <div class="message-preview-text">${message.preview}</div>
                    </div>
                </div>
            `;
        });
        
        // إعادة إعداد مستمعي الأحداث
        const messageItems = document.querySelectorAll('.message-preview');
        messageItems.forEach(item => {
            item.addEventListener('click', function() {
                const messageId = parseInt(this.getAttribute('data-message-id'));
                const messageType = this.getAttribute('data-type');
                openMessage(messageId, messageType);
                
                // تحديد الرسالة النشطة
                document.querySelectorAll('.message-preview').forEach(msg => {
                    msg.classList.remove('active');
                });
                this.classList.add('active');
                this.classList.remove('unread');
                
                // تحديث حالة القراءة
                if (messageType === 'inbox') {
                    const messageIndex = messagesData.inbox.findIndex(msg => msg.id === messageId);
                    if (messageIndex !== -1) {
                        messagesData.inbox[messageIndex].read = true;
                    }
                }
            });
        });
    }
}

// تبديل تبويب الرسائل
function switchMessageTab(type) {
    loadMessagesList(type);
}

// فتح رسالة
function openMessage(messageId, type) {
    const messageContent = document.querySelector('.message-content');
    if (messageContent) {
        // البحث عن الرسالة
        let message;
        switch (type) {
            case 'inbox':
                message = messagesData.inbox.find(msg => msg.id === messageId);
                break;
            case 'sent':
                message = messagesData.sent.find(msg => msg.id === messageId);
                break;
            case 'drafts':
                message = messagesData.drafts.find(msg => msg.id === messageId);
                break;
        }
        
        if (message) {
            // عرض محتوى الرسالة
            messageContent.innerHTML = `
                <div class="message-title">
                    <h3>${message.subject}</h3>
                    <div class="message-meta">
                        <span><strong>${type === 'sent' ? 'إلى:' : 'من:'}</strong> ${type === 'sent' ? message.recipient : message.sender}</span>
                        <span><strong>التاريخ:</strong> ${message.date}</span>
                        <span><strong>الوقت:</strong> ${message.time}</span>
                    </div>
                </div>
                <div class="message-actions">
                    <button><i class="fas fa-reply"></i> رد</button>
                    <button><i class="fas fa-reply-all"></i> رد للكل</button>
                    <button><i class="fas fa-forward"></i> إعادة توجيه</button>
                    <button><i class="fas fa-trash"></i> حذف</button>
                </div>
                <div class="message-body">
                    ${message.content}
                </div>
            `;
            
            // إضافة المرفقات إذا وجدت
            if (message.attachments && message.attachments.length > 0) {
                let attachmentsHTML = `
                    <div class="message-attachments">
                        <h4>المرفقات (${message.attachments.length})</h4>
                `;
                
                message.attachments.forEach(attachment => {
                    attachmentsHTML += `
                        <div class="attachment">
                            <i class="fas fa-file-pdf"></i>
                            <div class="attachment-name">${attachment.name} (${attachment.size})</div>
                            <a href="#" class="btn-download"><i class="fas fa-download"></i> تنزيل</a>
                        </div>
                    `;
                });
                
                attachmentsHTML += `</div>`;
                messageContent.innerHTML += attachmentsHTML;
            }
            
            // إضافة نموذج الرد
            messageContent.innerHTML += `
                <div class="reply-form">
                    <h4>الرد</h4>
                    <textarea placeholder="اكتب ردك هنا..."></textarea>
                    <div class="form-actions">
                        <button class="btn-attach"><i class="fas fa-paperclip"></i> إرفاق ملف</button>
                        <button class="btn-send"><i class="fas fa-paper-plane"></i> إرسال</button>
                    </div>
                </div>
            `;
        }
    }
}

// ===== تهيئة الوضع المظلم =====
// التحقق من تفضيل الوضع المظلم المحفوظ
document.addEventListener('DOMContentLoaded', function() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        const themeIcon = document.querySelector('.theme-toggle i');
        if (themeIcon) {
            themeIcon.className = 'fas fa-sun';
        }
    }
});