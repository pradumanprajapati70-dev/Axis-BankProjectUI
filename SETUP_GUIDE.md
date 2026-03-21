# AxisBank Role-Based Login Setup Guide

## कदम दर कदम (Step by Step)

### 0️⃣ Backend + DB config पहले सही करें
Angular UI database se direct connect nahi karta. Flow ye hai:

```text
Angular UI -> API -> SQL Server
```

Isliye agar backend ki `appsettings.json` me SQL Server connection string machine-specific hai, to doosri machine par backend me ye values update karni hongi:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=YOUR-MACHINE\\SQLEXPRESS;Database=AxisBankDb;Trusted_Connection=True;TrustServerCertificate=True"
}
```

UI side par machine-specific changes ke liye ab do config files hain:

- `proxy.conf.json`: local development me Angular se backend proxy target
- `public/app-config.json`: browser/SSR runtime API base path aur endpoint mapping

### 1️⃣ **Development Server Start करें**
```bash
ng serve
# या
npm start
```
Server शुरू होगा: `http://localhost:4200`

### 2️⃣ **Browser में खोलें**
- निम्नलिखित में से कोई एक URL खोलें:
  - `http://localhost:4200/` (मुख्य Angular ऐप, यही सही login entry point है)
  - `http://localhost:4200/nexbank-login-role.html` (legacy URL, अब Angular app root पर redirect होता है)

### 3️⃣ API endpoint config करें

`public/app-config.json`:

```json
{
  "apiBaseUrl": "/api",
  "endpoints": {
    "login": "/Auth/login",
    "adminUsers": "/Auth/users",
    "dashboard": "/dashboard",
    "accounts": "/accounts"
  }
}
```

Local dev me `proxy.conf.json` ka `target` apni .NET API URL/port par point karein.

```json
{
  "/api": {
    "target": "http://localhost:5110",
    "secure": false,
    "changeOrigin": true
  }
}
```

### 4️⃣ Login API response shape

UI ab demo credentials use nahi karta. Login API se kam se kam ye response expected hai:

```json
{
  "token": "jwt-token-here",
  "user": {
    "id": "1",
    "name": "Raj Kumar",
    "email": "raj@example.com",
    "role": "User",
    "initials": "RK"
  }
}
```

`data` envelope bhi supported hai:

```json
{
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": "1",
      "name": "Raj Kumar",
      "email": "raj@example.com",
      "role": "User"
    }
  }
}
```

---

## 🔧 Architecture

### Authentication Flow
```
Login Page (nexbank-login-role.html)
    ↓
call API login endpoint
    ↓
store JWT + user in sessionStorage
    ↓
AuthService → Restore user from sessionStorage
    ↓
Http interceptor → Bearer token attach
    ↓
Route Guards check role
    ↓
User/Admin Dashboard
```

### New Services Created
```
src/app/services/
  ├── app-config.service.ts      (Runtime API config)
  ├── auth.service.ts            (Login + session + token)
  ├── auth-token.interceptor.ts  (Bearer token injection)
  ├── banking-data.service.ts    (Dashboard/accounts data)
  ├── admin-data.service.ts      (Admin users data)
  └── auth.guard.ts              (Route Protection)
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
- Angular login flow root route `/` पर render होता है
- पूरा URL इस्तेमाल करें: `http://localhost:4200/`
- `http://localhost:4200/nexbank-login-role.html` सिर्फ legacy redirect URL है; static file को direct open मत करें

### समस्या 3: Login के बाद Dashboard नहीं जुड़ रहा
✅ **समाधान:**
1. Browser Console देखें (F12)
2. कोई Error दिख रहा है?
3. sessionStorage में token + user data hai?
```javascript
// Console में यह चलाएं:
console.log(JSON.parse(sessionStorage.getItem('nexbank_auth_session')))
```

### समस्या 4: API call 404/500 दे रही है
✅ **समाधान:**
1. `proxy.conf.json` ka target backend URL se match kare
2. `public/app-config.json` endpoints backend routes se match kare
3. Backend me SQL Server connection string valid ho
4. Backend CORS/proxy settings check karein

---

## 📋 Checklist

- [ ] `npm install` चलाया?
- [ ] `ng serve` चलाया?
- [ ] Backend API चल रही है?
- [ ] `proxy.conf.json` target sahi hai?
- [ ] `public/app-config.json` endpoints sahi hain?
- [ ] Backend `appsettings.json` me SQL Server connection string sahi hai?
- [ ] Browser में `http://localhost:4200` खोला?
- [ ] कोई error console में नहीं दिख रहा?
- [ ] sessionStorage में auth session save है?

---

## 🔗 Important Files

```
src/
  ├── app.ts                    (Main App Component)
  ├── app.routes.ts             (Routes + Guards)
  ├── app.config.ts             (Route Configuration)
  ├── services/
  │   ├── app-config.service.ts (Runtime API config)
  │   ├── auth.service.ts       (Auth Logic)
  │   ├── auth.guard.ts         (Route Guards)
  │   ├── banking-data.service.ts
  │   └── admin-data.service.ts
  ├── pages/user/               (User Components)
  └── pages/admin/              (Admin Components)

public/
  ├── app-config.json           (API runtime mapping)
  └── nexbank-login-role.html   (Login Page)
```

---

## 🚀 कागजी काम पूरा!

### क्या काम हुआ:
✅ API-based login integration
✅ JWT/session persistence
✅ Runtime API configuration
✅ Dashboard/accounts/admin users API binding
✅ Route guards for role protection
✅ Automatic redirect based on role
✅ Submenu functionality (Dropdowns)
✅ Proxy-based local API routing

### अगली बार Login करने के लिए:
1. `ng serve` चलाएं
2. `http://localhost:4200` खोलें
3. Login करें
4. Dashboard अपने role के अनुसार खुलेगा
