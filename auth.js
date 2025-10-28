// ===== إدارة المصادقة وجلسات المستخدم =====

// بيانات المستخدمين للعرض التوضيحي
const demoUsers = [
    {
        id: '20230123',
        username: 'student',
        password: 'password',
        name: 'محمد أحمد',
        email: 'mohamed.ahmed@college.edu.sa',
        phone: '+966501234567',
        role: 'student',
        department: 'علوم الحاسب',
        level: 'المستوى الثالث',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg'
    },
    {
        id: 'admin',
        username: 'admin',
        password: 'admin123',
        name: 'مدير النظام',
        email: 'admin@college.edu.sa',
        phone: '+966501234568',
        role: 'admin',
        department: 'إدارة النظام',
        avatar: 'https://randomuser.me/api/portraits/men/2.jpg'
    },
    {
        id: 'prof123',
        username: 'professor',
        password: 'prof123',
        name: 'د. أحمد محمد',
        email: 'ahmed.mohamed@college.edu.sa',
        phone: '+966501234569',
        role: 'professor',
        department: 'علوم الحاسب',
        avatar: 'https://randomuser.me/api/portraits/men/3.jpg'
    }
];

// التحقق من حالة تسجيل الدخول عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
    setupAuthListeners();
});

// إعداد مستمعي أحداث المصادقة
function setupAuthListeners() {
    // مستمع نموذج تسجيل الدخول
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    // مستمع زر تسجيل الخروج
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout();
        });
    }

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
}

// التحقق من حالة تسجيل الدخول
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    
    if (isLoggedIn) {
        showDashboard();
        updateUserInfo();
        
        // تحميل البيانات الأولية
        navigateTo('overview');
    } else {
        showLoginScreen();
    }
}

// معالجة تسجيل الدخول
function handleLogin() {
    const usernameInput = document.getElementById('student-id');
    const passwordInput = document.getElementById('password');
    if (!usernameInput || !passwordInput) {
        return;
    }
    const username = usernameInput.value;
    const password = passwordInput.value;
    
    // التحقق من بيانات المستخدم
    const user = authenticateUser(username, password);
    
    if (user) {
        // حفظ بيانات الجلسة
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userId', user.id);
        localStorage.setItem('username', user.username);
        localStorage.setItem('userRole', user.role);
        localStorage.setItem('userName', user.name);
        localStorage.setItem('userAvatar', user.avatar);
        
        // عرض لوحة التحكم
        showDashboard();
        updateUserInfo();
        
        // تحميل البيانات الأولية
        navigateTo('overview');
    } else {
        // عرض رسالة خطأ
        showLoginError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
}

// التحقق من بيانات المستخدم
function authenticateUser(username, password) {
    return demoUsers.find(user => 
        (user.username === username || user.id === username) && 
        user.password === password
    );
}

// عرض رسالة خطأ في تسجيل الدخول
function showLoginError(message) {
    const errorElement = document.getElementById('login-error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        // إخفاء الرسالة بعد 3 ثوانٍ
        setTimeout(() => {
            errorElement.style.display = 'none';
        }, 3000);
    }
}

// تسجيل الخروج
function handleLogout() {
    // حذف بيانات الجلسة
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userAvatar');
    
    // عرض شاشة تسجيل الدخول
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
}

// تحديث معلومات المستخدم في الواجهة
function updateUserInfo() {
    const userName = localStorage.getItem('userName') || 'المستخدم';
    const userRole = localStorage.getItem('userRole') || 'student';
    const userAvatar = localStorage.getItem('userAvatar');
    
    // تحديث اسم المستخدم
    const userNameElements = document.querySelectorAll('.user-name');
    userNameElements.forEach(element => {
        element.textContent = userName;
    });
    
    // تحديث صورة المستخدم
    const userAvatarElements = document.querySelectorAll('.user-profile img');
    userAvatarElements.forEach(element => {
        if (userAvatar) {
            element.src = userAvatar;
        }
    });
    
    // تحديث دور المستخدم
    const userRoleElements = document.querySelectorAll('.user-role');
    userRoleElements.forEach(element => {
        let roleText = 'طالب';
        switch (userRole) {
            case 'admin':
                roleText = 'مدير النظام';
                break;
            case 'professor':
                roleText = 'أستاذ';
                break;
        }
        element.textContent = roleText;
    });
    
    // تخصيص الواجهة حسب دور المستخدم
    customizeInterfaceByRole(userRole);
}

// تخصيص الواجهة حسب دور المستخدم
function customizeInterfaceByRole(role) {
    // إخفاء/إظهار العناصر حسب الدور
    const adminElements = document.querySelectorAll('.admin-only');
    const professorElements = document.querySelectorAll('.professor-only');
    const studentElements = document.querySelectorAll('.student-only');
    
    // إخفاء جميع العناصر المخصصة أولاً
    adminElements.forEach(element => element.style.display = 'none');
    professorElements.forEach(element => element.style.display = 'none');
    studentElements.forEach(element => element.style.display = 'none');
    
    // إظهار العناصر المناسبة للدور
    switch (role) {
        case 'admin':
            adminElements.forEach(element => element.style.display = '');
            break;
        case 'professor':
            professorElements.forEach(element => element.style.display = '');
            break;
        case 'student':
            studentElements.forEach(element => element.style.display = '');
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
    if (themeIcon) {
        themeIcon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// تبديل القائمة المتنقلة للأجهزة الصغيرة
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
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