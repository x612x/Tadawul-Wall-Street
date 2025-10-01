# Tadawul Wall Street - دليل التفعيل

## 📧 تفعيل نظام الإيميل

### الطريقة الأولى: EmailJS (الأسهل والأسرع)

1. **إنشاء حساب EmailJS:**
   - اذهب إلى https://www.emailjs.com/
   - أنشئ حساب مجاني
   - ستحصل على 200 إيميل مجاني شهرياً

2. **إضافة خدمة الإيميل:**
   - اذهب إلى Email Services
   - اختر Gmail أو Outlook أو أي خدمة أخرى
   - اربط حسابك

3. **إنشاء قالب إيميل:**
   - اذهب إلى Email Templates
   - أنشئ قالب جديد
   - استخدم المتغيرات: `{{to_email}}`, `{{subject}}`, `{{message}}`

4. **تحديث الكود:**
   - افتح `script.js`
   - ابحث عن `YOUR_USER_ID` واستبدلها بـ User ID الخاص بك
   - ابحث عن `YOUR_SERVICE_ID` واستبدلها بـ Service ID
   - ابحث عن `YOUR_TEMPLATE_ID` واستبدلها بـ Template ID

### الطريقة الثانية: SendGrid

1. إنشاء حساب في SendGrid
2. الحصول على API Key
3. استخدام API لإرسال الإيميلات

## 📱 تفعيل نظام SMS

### الطريقة الأولى: Twilio

1. **إنشاء حساب Twilio:**
   - اذهب إلى https://www.twilio.com/
   - أنشئ حساب (تحصل على $15 مجاني)
   - احصل على Account SID و Auth Token

2. **شراء رقم هاتف:**
   - اذهب إلى Phone Numbers
   - اشتر رقم هاتف (حوالي $1/شهر)

3. **تحديث الكود:**
   - افتح `script.js`
   - ابحث عن `YOUR_ACCOUNT_SID` واستبدلها
   - ابحث عن `YOUR_AUTH_TOKEN` واستبدلها
   - ابحث عن `YOUR_TWILIO_PHONE_NUMBER` واستبدلها
   - أزل التعليقات من الكود

### الطريقة الثانية: AWS SNS

1. إنشاء حساب AWS
2. تفعيل خدمة SNS
3. الحصول على API Keys
4. استخدام API لإرسال SMS

## 🔧 خطوات التفعيل السريع

### للإيميل (EmailJS):
```javascript
// في script.js، استبدل هذه القيم:
emailjs.init("YOUR_USER_ID"); // ضع User ID هنا
emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {...});
```

### للـ SMS (Twilio):
```javascript
// أزل التعليقات من دالة sendSMS في script.js
// واستبدل القيم:
'YOUR_ACCOUNT_SID'
'YOUR_AUTH_TOKEN'  
'YOUR_TWILIO_PHONE_NUMBER'
```

## 📊 التكلفة التقديرية

### EmailJS:
- **مجاني:** 200 إيميل/شهر
- **مدفوع:** $20/شهر لـ 10,000 إيميل

### Twilio:
- **رقم الهاتف:** $1/شهر
- **SMS:** $0.0075 لكل رسالة (السعودية)

## 🚀 البدائل المجانية

### للإيميل:
- **EmailJS:** 200 إيميل مجاني/شهر
- **Formspree:** 50 إرسال مجاني/شهر
- **Netlify Forms:** مجاني للمواقع على Netlify

### للـ SMS:
- **Twilio:** $15 رصيد مجاني
- **AWS SNS:** 100 SMS مجاني/شهر
- **Firebase:** مجاني لحد معين

## 📞 الدعم

إذا احتجت مساعدة في التفعيل:
- 📧 إيميل: TadawulWallStreet@hotmail.com
- 📱 واتساب: 0544887906

## 🔒 الأمان

- جميع البيانات محمية
- لا يتم حفظ كلمات المرور
- التحقق من صحة البيانات
- تشفير الاتصالات

---

**ملاحظة:** النظام يعمل الآن في وضع المحاكاة (console). بعد التفعيل سيعمل فعلياً!
