/* ============================================================
   auth.js — Basit, tarayıcı taraflı (localStorage) kimlik
   doğrulama simülasyonu.

   NOT: Bu gerçek/güvenli bir kimlik doğrulama sistemi DEĞİLDİR.
   Şifreler tarayıcıda düz metin olarak saklanır. Bu yapı sadece
   ön yüz (front-end) mantığını öğrenmek / göstermek içindir.
   Gerçek bir projede şifreler asla tarayıcıda saklanmamalı,
   bunun yerine bir sunucu + veritabanı + şifre "hashleme"
   (örn. bcrypt) kullanılmalıdır.
   ============================================================ */

const AuthStore = (function () {
  const USERS_KEY = "et_portfolio_users";
  const SESSION_KEY = "et_portfolio_session";

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function register({ name, email, password }) {
    const users = getUsers();
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { ok: false, message: "Bu e-posta adresi ile zaten bir hesap var." };
    }
    users.push({ name, email, password, createdAt: new Date().toISOString() });
    saveUsers(users);
    setSession({ name, email });
    return { ok: true, message: "Kayıt başarılı! Yönlendiriliyorsunuz..." };
  }

  function login({ email, password }) {
    const users = getUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) {
      return { ok: false, message: "E-posta veya şifre hatalı." };
    }
    setSession({ name: user.name, email: user.email });
    return { ok: true, message: "Giriş başarılı! Yönlendiriliyorsunuz..." };
  }

  function setSession(session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  return { register, login, getSession, logout };
})();

window.AuthStore = AuthStore;

/* ----------------------------------------------------------
   Form bağlama yardımcı fonksiyonu — sayfa yüklendiğinde
   login.html / register.html üzerindeki formları dinler
---------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {

  // Zaten giriş yapmışsa auth sayfalarında uyar
  const authAlert = (el, type, msg) => {
    el.className = `alert auth-alert alert-${type} mt-3`;
    el.textContent = msg;
    el.style.display = "block";
  };

  /* ---------- KAYIT FORMU ---------- */
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const password = document.getElementById("regPassword").value;
      const password2 = document.getElementById("regPassword2").value;
      const alertBox = document.getElementById("registerAlert");
      const terms = document.getElementById("regTerms");

      if (!name || !email || !password || !password2) {
        authAlert(alertBox, "danger", "Lütfen tüm alanları doldurun.");
        return;
      }
      if (password.length < 6) {
        authAlert(alertBox, "danger", "Şifre en az 6 karakter olmalı.");
        return;
      }
      if (password !== password2) {
        authAlert(alertBox, "danger", "Şifreler birbiriyle uyuşmuyor.");
        return;
      }
      if (terms && !terms.checked) {
        authAlert(alertBox, "danger", "Devam etmek için şartları kabul etmelisiniz.");
        return;
      }

      const result = AuthStore.register({ name, email, password });
      authAlert(alertBox, result.ok ? "success" : "danger", result.message);

      if (result.ok) {
        registerForm.reset();
        setTimeout(() => (window.location.href = "index.html"), 1200);
      }
    });
  }

  /* ---------- GİRİŞ FORMU ---------- */
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const alertBox = document.getElementById("loginAlert");

      if (!email || !password) {
        authAlert(alertBox, "danger", "Lütfen e-posta ve şifrenizi girin.");
        return;
      }

      const result = AuthStore.login({ email, password });
      authAlert(alertBox, result.ok ? "success" : "danger", result.message);

      if (result.ok) {
        setTimeout(() => (window.location.href = "index.html"), 1000);
      }
    });
  }
});
