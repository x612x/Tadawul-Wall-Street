// ===============================
// Tadawul Wall Street - JavaScript
// ===============================

document.addEventListener('DOMContentLoaded', function() {
    // تهيئة EmailJS
    initEmailJS();
    
    // تهيئة النماذج
    initForms();
    
    // تهيئة التنقل
    initNavigation();
    
    // تهيئة الرسوم البيانية المتحركة
    initLiveCharts();
    
    // تحديث واجهة المستخدم
    updateUserInterface();
});

// ===============================
// تهيئة النماذج
// ===============================
function initForms() {
    // نموذج تسجيل الدخول
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // نموذج إنشاء الحساب
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // نموذج الاتصال
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContact);
    }
    
    // نموذج التحقق من الإيميل
    const emailVerificationForm = document.getElementById('emailVerificationForm');
    if (emailVerificationForm) {
        emailVerificationForm.addEventListener('submit', handleEmailVerification);
    }
}

// ===============================
// تهيئة التنقل
// ===============================
function initNavigation() {
    // التنقل المتنقل
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // التنقل السلس
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // إغلاق القائمة المتنقلة بعد النقر
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
            }
        });
    });
    
    // تأثير التمرير على الهيدر
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'var(--white)';
            header.style.backdropFilter = 'none';
        }
    });
}

// ===============================
// تهيئة الرسوم البيانية المتحركة
// ===============================
function initLiveCharts() {
    const bars = document.querySelectorAll('.mini-chart .bar');
    
    bars.forEach((bar, index) => {
        // تأخير متدرج للرسوم المتحركة
        setTimeout(() => {
            bar.style.animation = 'growUp 1s ease forwards';
        }, index * 200);
    });
}

// ===============================
// تهيئة EmailJS
// ===============================
function initEmailJS() {
    let attempts = 0;
    const maxAttempts = 5;
    
    const tryInit = () => {
        attempts++;
        
        if (typeof emailjs !== 'undefined') {
            try {
                emailjs.init("jYdYx7GdQJaiGubOq");
                console.log('✅ تم تهيئة EmailJS بنجاح');
                return true;
            } catch (error) {
                console.error('❌ خطأ في تهيئة EmailJS:', error);
            }
        } else {
            console.log(`⏳ محاولة تحميل EmailJS... (${attempts}/${maxAttempts})`);
        }
        
        if (attempts < maxAttempts) {
            setTimeout(tryInit, 2000);
        } else {
            console.error('❌ فشل في تحميل EmailJS بعد عدة محاولات');
        }
        
        return false;
    };
    
    setTimeout(tryInit, 1000);
}

// ===============================
// إدارة النوافذ المنبثقة
// ===============================
function openLoginModal() {
    closeAllModals();
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function openRegisterModal() {
    closeAllModals();
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

function switchToRegister() {
    closeLoginModal();
    setTimeout(() => openRegisterModal(), 100);
}

function switchToLogin() {
    closeRegisterModal();
    setTimeout(() => openLoginModal(), 100);
}

// ===============================
// متغيرات عامة
// ===============================
let tempUserData = null;
let emailVerificationCode = null;

// ===============================
// معالجة تسجيل الدخول
// ===============================
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!isValidEmail(email)) {
        showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
        return;
    }
    
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = registeredUsers.find(u => u.email === email);
    
    if (!user) {
        showNotification('هذا الحساب غير مسجل. يرجى إنشاء حساب جديد أولاً', 'error');
        return;
    }
    
    if (user.password !== password) {
        showNotification('كلمة المرور غير صحيحة', 'error');
        return;
    }
    
    if (!user.verified) {
        showNotification('هذا الحساب غير مفعل. يرجى التحقق من إيميلك', 'error');
        return;
    }
    
    localStorage.setItem('currentUser', JSON.stringify({
        email: user.email,
        name: user.name,
        loginTime: new Date().toISOString()
    }));
    
    showNotification(`مرحباً ${user.name}! تم تسجيل الدخول بنجاح`, 'success');
    closeLoginModal();
    updateUserInterface();
}

// ===============================
// معالجة إنشاء الحساب
// ===============================
function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    if (!name.trim()) {
        showNotification('يرجى إدخال الاسم', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
        return;
    }
    
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const existingUser = registeredUsers.find(u => u.email === email);
    
    if (existingUser) {
        showNotification('هذا الإيميل مسجل بالفعل', 'error');
        return;
    }
    
    tempUserData = {
        name: name,
        email: email,
        password: password,
        joinDate: new Date().toISOString()
    };
    
    sendEmailVerificationCode(email);
    showNotification('تم إرسال رمز التحقق إلى إيميلك', 'success');
    closeRegisterModal();
}

// ===============================
// نوافذ التحقق من الإيميل
// ===============================
function openEmailVerificationModal(email) {
    closeAllModals();
    const modal = document.getElementById('emailVerificationModal');
    const emailDisplay = document.getElementById('emailDisplay');
    
    if (modal && emailDisplay) {
        emailDisplay.textContent = email;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            const codeInput = document.getElementById('emailCode');
            if (codeInput) codeInput.focus();
        }, 300);
    }
}

function closeEmailVerificationModal() {
    const modal = document.getElementById('emailVerificationModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function sendEmailVerificationCode(email) {
    emailVerificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    const emailData = {
        to_email: email,
        passcode: emailVerificationCode,
        time: new Date(Date.now() + 15 * 60 * 1000).toLocaleString('ar-SA')
    };
    
    if (typeof emailjs !== 'undefined') {
        emailjs.send("service_mm2r50e", "template_plbumsv", emailData)
            .then(function(response) {
                console.log('تم إرسال رمز التحقق للإيميل بنجاح:', response);
                setTimeout(() => openEmailVerificationModal(email), 1000);
            })
            .catch(function(error) {
                console.log('فشل في إرسال رمز التحقق للإيميل:', error);
                showNotification('فشل في إرسال رمز التحقق، حاول مرة أخرى', 'error');
            });
    }
    
    console.log('رمز التحقق المرسل:', emailVerificationCode);
}

function handleEmailVerification(e) {
    e.preventDefault();
    
    const enteredCode = document.getElementById('emailCode').value;
    
    if (enteredCode === emailVerificationCode) {
        const userData = {
            name: tempUserData.name,
            email: tempUserData.email,
            password: tempUserData.password,
            joinDate: tempUserData.joinDate,
            verified: true
        };
        
        let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        registeredUsers.push(userData);
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        
        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('currentUser', JSON.stringify({
            email: tempUserData.email,
            name: tempUserData.name,
            loginTime: new Date().toISOString()
        }));
        
        showNotification('تم إنشاء الحساب بنجاح! مرحباً بك!', 'success');
        closeEmailVerificationModal();
        updateUserInterface();
        
        tempUserData = null;
        emailVerificationCode = null;
    } else {
        showNotification('رمز التحقق غير صحيح', 'error');
    }
}

function resendEmailCode() {
    if (tempUserData && tempUserData.email) {
        sendEmailVerificationCode(tempUserData.email);
        showNotification('تم إعادة إرسال رمز التحقق', 'success');
    }
}

// ===============================
// معالجة نموذج الاتصال
// ===============================
function handleContact(e) {
    e.preventDefault();
    
    const form = document.getElementById('contactForm');
    const formData = new FormData(form);
    
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const phone = formData.get('phone') || '';
    const message = formData.get('message') || '';
    
    const data = { name, email, phone, message };
    
    // التحقق من البيانات
    if (!name.trim()) {
        showNotification('يرجى إدخال الاسم', 'error');
        return false;
    }
    
    if (!email.trim() || !isValidEmail(email)) {
        showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
        return false;
    }
    
    if (!phone.trim() || !isValidPhone(phone)) {
        showNotification('يرجى إدخال رقم هاتف صحيح', 'error');
        return false;
    }
    
    if (!message.trim()) {
        showNotification('يرجى كتابة الرسالة', 'error');
        return false;
    }
    
    showNotification('جاري إرسال الرسالة...', 'info');
    sendContactEmail(data);
    
    return false;
}

function sendContactEmail(data) {
    console.log('🔄 بدء إرسال الرسالة...', data);
    
    // التحقق من وجود EmailJS
    if (typeof emailjs === 'undefined') {
        console.error('❌ EmailJS غير متوفر');
        showNotification('خطأ: نظام الإرسال غير متاح، يرجى المحاولة لاحقاً', 'error');
        return;
    }
    
    const templateParams = {
        name: data.name,
        emil: data.email,
        phone: data.phone || 'غير محدد',
        time: new Date().toLocaleString('ar-SA'),
        message: data.message,
        title: `رسالة جديدة من ${data.name}`
    };
    
    console.log('📧 معاملات الإرسال:', templateParams);
    
    // إظهار إشعار التحميل
    showNotification('جاري إرسال رسالتك...', 'info');
    
    // محاولة الإرسال
    emailjs.send("service_mm2r50e", "template_qkwyi5n", templateParams)
        .then(function(response) {
            console.log('✅ تم إرسال الرسالة بنجاح:', response);
            
            // إشعار النجاح
            showNotification('✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');
            
            // مسح النموذج
            setTimeout(() => {
                const form = document.getElementById('contactForm');
                if (form) {
                    form.reset();
                    console.log('🔄 تم مسح النموذج');
                }
            }, 2000);
            
        })
        .catch(function(error) {
            console.error('❌ فشل في إرسال الرسالة:', error);
            
            // رسالة خطأ مفصلة
            let errorMessage = 'فشل في إرسال الرسالة';
            let showAlternative = false;
            
            if (error.text) {
                console.error('تفاصيل الخطأ:', error.text);
                
                if (error.text.includes('Daily Message/Recipient limit exceeded') || 
                    error.text.includes('RefuseQuota') || 
                    error.text.includes('ShowTierUpgrade')) {
                    errorMessage = 'تم تجاوز الحد اليومي للرسائل في Outlook';
                    showAlternative = true;
                } else if (error.text.includes('Invalid template')) {
                    errorMessage = 'خطأ في قالب الإيميل';
                } else if (error.text.includes('Invalid service')) {
                    errorMessage = 'خطأ في خدمة الإيميل';
                } else if (error.text.includes('Invalid user')) {
                    errorMessage = 'خطأ في إعدادات المستخدم';
                }
            }
            
            showNotification(`❌ ${errorMessage}`, 'error');
            
            if (showAlternative) {
                setTimeout(() => {
                    showNotification('💡 يمكنك التواصل عبر WhatsApp: 0544887906', 'info');
                }, 3000);
            }
        });
}

// ===============================
// تحديث واجهة المستخدم
// ===============================
function updateUserInterface() {
    const userData = localStorage.getItem('userData');
    const currentUser = localStorage.getItem('currentUser');
    
    if (userData || currentUser) {
        const user = JSON.parse(userData || currentUser);
        
        const authButtons = document.getElementById('authButtons');
        const userMenu = document.getElementById('userMenu');
        const userName = document.getElementById('userName');
        
        if (authButtons && userMenu && userName && user.name) {
            authButtons.style.display = 'none';
            userMenu.style.display = 'block';
            userName.textContent = user.name;
        }
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userData');
    
    showNotification('تم تسجيل الخروج بنجاح', 'success');
    
    setTimeout(() => {
        location.reload();
    }, 1000);
}

// ===============================
// دوال مساعدة
// ===============================
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^(\+966|0)?[5-9][0-9]{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function showNotification(message, type = 'info') {
    // إزالة الإشعارات السابقة
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // إنشاء الإشعار الجديد
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // إظهار الإشعار
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // إخفاء الإشعار بعد 6 ثوانٍ
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 6000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success':
            return '✅';
        case 'error':
            return '❌';
        case 'warning':
            return '⚠️';
        case 'info':
        default:
            return 'ℹ️';
    }
}

// ===============================
// دوال إضافية للمستخدم
// ===============================
function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

function showUserDashboard() {
    showNotification('لوحة التحكم - قيد التطوير', 'info');
}

function showUserProfile() {
    showNotification('الملف الشخصي - قيد التطوير', 'info');
}

function showUserRecommendations() {
    showNotification('توصياتي - قيد التطوير', 'info');
}

function openContactModal() {
    smoothScroll('#contact');
}

function smoothScroll(targetId) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ===============================
// دوال التبويبات والميزات الجديدة
// ===============================
function showEduTab(tabName) {
    // إزالة الكلاس النشط من جميع الأزرار
    document.querySelectorAll('.edu-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // إزالة الكلاس النشط من جميع المحتويات
    document.querySelectorAll('.edu-tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // إضافة الكلاس النشط للزر المحدد
    document.querySelector(`[onclick="showEduTab('${tabName}')"]`).classList.add('active');
    
    // إضافة الكلاس النشط للمحتوى المحدد
    const targetContent = document.getElementById(`${tabName}-content`);
    if (targetContent) {
        targetContent.classList.add('active');
    }
    
    // إظهار إشعار
    const tabNames = {
        'basics': 'أساسيات التداول',
        'advanced': 'المستوى المتقدم',
        'strategies': 'الاستراتيجيات'
    };
    
    showNotification(`تم فتح: ${tabNames[tabName] || tabName}`, 'success');
}

// ===============================
// إغلاق القوائم المنسدلة عند النقر خارجها
// ===============================
document.addEventListener('click', function(e) {
    const userMenu = document.getElementById('userDropdown');
    const userBtn = document.querySelector('.user-btn');
    
    if (userMenu && userBtn && !userBtn.contains(e.target) && !userMenu.contains(e.target)) {
        userMenu.classList.remove('show');
    }
    
    // إغلاق النوافذ المنبثقة عند النقر خارجها
    const modals = document.querySelectorAll('.modal.active');
    modals.forEach(modal => {
        if (e.target === modal) {
            closeAllModals();
        }
    });
});

// ===============================
// إضافة CSS للرسوم المتحركة
// ===============================
const style = document.createElement('style');
style.textContent = `
    @keyframes growUp {
        from {
            height: 0;
        }
        to {
            height: var(--target-height);
        }
    }
    
    .mini-chart .bar {
        --target-height: attr(data-height);
    }
`;
document.head.appendChild(style);

console.log('تم تحميل نظام Tadawul Wall Street بنجاح');