# AxisBank Role-Based Login Setup Guide

## कदम दर कदम (Step by Step)

### 1️⃣ **Development Server Start करें**
```bash
ng serve
# या
npm start
```
Server शुरू होगा: `http://localhost:4200`

### 2️⃣ **Browser में खोलें**
- निम्नलिखित में से कोई एक URL खोलें:
  - `http://localhost:4200/` (मुख्य Angular ऐप)
  - `http://localhost:4200/public/nexbank-login-role.html` (लॉगिन पेज)

### 3️⃣ **Login करने के लिए ये Credentials Use करें:**

#### 👤 USER Role
```
Email: user@nexbank.com
Password: User@123
```

#### 🔐 ADMIN Role
```
Email: admin@nexbank.com
Password: Admin@123
```

---

## 🔧 Architecture

### Authentication Flow
```
Login Page (nexbank-login-role.html)
    ↓
validate role & store in sessionStorage
    ↓
enterDashboard() → Redirect to Angular route
    ↓
AuthService → Restore user from sessionStorage
    ↓
Route Guards check role
    ↓
User/Admin Dashboard
```

### New Services Created
```
src/app/services/
  ├── auth.service.ts      (User & Role Management)
  └── auth.guard.ts        (Route Protection)
```

### Route Protection
```
/user/*        → userGuard (केवल User role)
/admin/*       → adminGuard (केवल Admin role)
```

---

## ⚠️ अगर Files Load नहीं हो रहे हैं:

### समस्या 1: Angular App नहीं खुल रहा
✅ **समाधान:**
```bash
# npm install चलाएं
npm install

# Cache clear करें
npm cache clean --force

# फिर से serve करें
ng serve --open
```

### समस्या 2: Login Page नहीं दिख रहा
✅ **समाधान:**
- सुनिश्चित करें कि `public/nexbank-login-role.html` फ़ाइल मौजूद है
- Angular CLI automatically public folder serve करता है
- पूरा URL इस्तेमाल करें: `http://localhost:4200/nexbank-login-role.html`

### समस्या 3: Login के बाद Dashboard नहीं जुड़ रहा
✅ **समाधान:**
1. Browser Console देखें (F12)
2. कोई Error दिख रहा है?
3. sessionStorage में user data है?
```javascript
// Console में यह चलाएं:
console.log(JSON.parse(sessionStorage.getItem('nexbank_user')))
```

---

## 📋 Checklist

- [ ] `npm install` चलाया?
- [ ] `ng serve` चलाया?
- [ ] Browser में `http://localhost:4200` खोला?
- [ ] कोई error console में नहीं दिख रहा?
- [ ] Login credentials सही हैं?
- [ ] sessionStorage में user data save है?

---

## 🔗 Important Files

```
src/
  ├── app.ts                    (Main App Component)
  ├── app.routes.ts             (Routes + Guards)
  ├── app.config.ts             (Route Configuration)
  ├── services/
  │   ├── auth.service.ts       (Auth Logic)
  │   └── auth.guard.ts         (Route Guards)
  ├── pages/user/               (User Components)
  └── pages/admin/              (Admin Components)

public/
  └── nexbank-login-role.html   (Login Page)
```

---

## 🚀 कागजी काम पूरा!

### क्या काम हुआ:
✅ Role-based login validation
✅ Route guards for role protection
✅ Automatic redirect based on role
✅ Submenu functionality (Dropdowns)
✅ Session persistence

### अगली बार Login करने के लिए:
1. `ng serve` चलाएं
2. `http://localhost:4200` खोलें
3. Login करें
4. Dashboard अपने role के अनुसार खुलेगा
