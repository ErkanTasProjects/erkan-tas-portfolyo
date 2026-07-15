/* ============================================================
   main.js — Tüm sayfalarda ortak çalışan genel davranışlar
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  /* ----------------------------------------------------------
     1) SCROLL REVEAL — .reveal sınıfına sahip elemanlar
        ekrana girince görünür hale gelir (IntersectionObserver)
  ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ----------------------------------------------------------
     2) SAYAÇ ANİMASYONU — data-count="123" özelliğine sahip
        elemanlar ekrana gelince 0'dan hedef sayıya sayar
  ---------------------------------------------------------- */
  const counters = document.querySelectorAll("[data-count]");
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute("data-count"), 10) || 0;
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window && counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ----------------------------------------------------------
     3) BECERİ ÇUBUKLARI — data-skill="85" -> genişlik %85
  ---------------------------------------------------------- */
  const skillBars = document.querySelectorAll("[data-skill]");
  if ("IntersectionObserver" in window && skillBars.length) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const val = entry.target.getAttribute("data-skill");
          entry.target.style.width = val + "%";
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    skillBars.forEach((el) => skillObserver.observe(el));
  }

  /* ----------------------------------------------------------
     4) YAZI YAZMA (TYPING) ANİMASYONU — hero bölümündeki
        unvan satırı için. #typedRole elemanı ve ROLES dizisi.
  ---------------------------------------------------------- */
  const typedEl = document.getElementById("typedRole");
  if (typedEl) {
    const roles = [
      "Siyaset Bilimi Öğrencisi",
      "Web Geliştirici Adayı",
      "Uluslararası İlişkiler Meraklısı",
      "Yapay Zekâ ile İlgilenen Girişimci"
    ];
    let roleIndex = 0, charIndex = 0, deleting = false;

    const type = () => {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(type, 1600);
          return;
        }
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(type, deleting ? 45 : 85);
    };
    type();
  }

  /* ----------------------------------------------------------
     5) SİTE İÇİ ARAMA — navbar arama kutusu
        Basit bir "sayfa dizini" üzerinde anlık filtreleme yapar.
  ---------------------------------------------------------- */
  const searchIndex = [
    { title: "Ana Sayfa", desc: "Giriş ve genel tanıtım", url: "index.html" },
    { title: "Hakkımda", desc: "Kişisel tanıtım yazısı", url: "hakkimda.html#hakkimda" },
    { title: "Eğitim", desc: "İnönü Üniversitesi, Anadolu Üniversitesi", url: "hakkimda.html#egitim" },
    { title: "Sertifikalar", desc: "Python, Girişimcilik, Yapay Zekâ ve diğerleri", url: "hakkimda.html#sertifikalar" },
    { title: "Teknik Yetkinlikler", desc: "HTML, CSS, JavaScript, Python, SQL", url: "hakkimda.html#yetkinlikler" },
    { title: "Diller", desc: "Türkçe ve İngilizce seviyeleri", url: "hakkimda.html#diller" },
    { title: "Projeler", desc: "Web platformu, İngilizce uygulaması, TÜBİTAK projesi", url: "projeler.html#projeler" },
    { title: "Deneyim", desc: "AIHEXA AR-GE ve gönüllü çalışmalar", url: "projeler.html#deneyim" },
    { title: "İletişim", desc: "Bana ulaşın", url: "projeler.html#iletisim" },
    { title: "Giriş Yap", desc: "Üye girişi", url: "login.html" },
    { title: "Kayıt Ol", desc: "Yeni hesap oluştur", url: "register.html" },
  ];

  const searchInput = document.getElementById("siteSearch");
  const searchResults = document.getElementById("searchResults");

  if (searchInput && searchResults) {
    searchInput.addEventListener("input", function () {
      const q = this.value.trim().toLocaleLowerCase("tr-TR");
      if (!q) {
        searchResults.style.display = "none";
        searchResults.innerHTML = "";
        return;
      }
      const matches = searchIndex.filter((item) =>
        item.title.toLocaleLowerCase("tr-TR").includes(q) ||
        item.desc.toLocaleLowerCase("tr-TR").includes(q)
      );

      searchResults.innerHTML = matches.length
        ? matches.map((m) => `
            <a href="${m.url}">
              <strong>${m.title}</strong><br>
              <span style="color:var(--muted); font-size:.78rem;">${m.desc}</span>
            </a>`).join("")
        : `<div class="search-empty">Sonuç bulunamadı.</div>`;

      searchResults.style.display = "block";
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-search")) {
        searchResults.style.display = "none";
      }
    });
  }

  /* ----------------------------------------------------------
     6) AKTİF NAVBAR LİNKİ — mevcut sayfa adına göre .active ekler
  ---------------------------------------------------------- */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-custom .nav-link").forEach((link) => {
    const linkPage = link.getAttribute("href").split("#")[0];
    if (linkPage === currentPage) link.classList.add("active");
  });

  /* ----------------------------------------------------------
     7) YUKARI ÇIK BUTONU
  ---------------------------------------------------------- */
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (scrollBtn) {
    window.addEventListener("scroll", () => {
      scrollBtn.style.display = window.scrollY > 500 ? "flex" : "none";
    });
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ----------------------------------------------------------
     8) OTURUM DURUMUNU NAVBAR'A YANSIT
        (auth.js içindeki AuthStore kullanılarak)
  ---------------------------------------------------------- */
  if (window.AuthStore) {
    const session = window.AuthStore.getSession();
    const authSlot = document.getElementById("authSlot");
    if (authSlot) {
      if (session) {
        authSlot.innerHTML = `
          <span class="nav-link d-flex align-items-center gap-2" style="cursor:default;">
            <i class="bi bi-person-check-fill text-teal"></i> ${session.name.split(" ")[0]}
          </span>
          <a href="#" id="logoutBtn" class="btn btn-nav-cta ms-lg-2">Çıkış Yap</a>
        `;
        const logoutBtn = document.getElementById("logoutBtn");
        logoutBtn.addEventListener("click", (e) => {
          e.preventDefault();
          window.AuthStore.logout();
          window.location.reload();
        });
      } else {
        authSlot.innerHTML = `
          <a href="login.html" class="nav-link">Giriş Yap</a>
          <a href="register.html" class="btn btn-nav-cta ms-lg-2">Kayıt Ol</a>
        `;
      }
    }
  }

});
