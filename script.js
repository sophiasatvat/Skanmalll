const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const tabs = document.querySelectorAll(".search-tab");
const feedback = document.getElementById("searchFeedback");
let selectedMode = "buy";

const modeNames = {
  buy: "خرید",
  rent: "اجاره",
  presale: "پیش‌فروش"
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    selectedMode = tab.dataset.mode;
    feedback.textContent = `جستجوی ${modeNames[selectedMode]} ملک انتخاب شد.`;
  });
});

document.getElementById("propertySearch").addEventListener("submit", (event) => {
  event.preventDefault();
  const selects = [...event.currentTarget.querySelectorAll("select")];
  const values = selects.map((select) => select.value).filter(Boolean);
  const details = values.length ? ` با فیلترهای انتخاب‌شده: ${values.join("، ")}` : "";
  feedback.textContent = `درخواست جستجوی ${modeNames[selectedMode]} ثبت شد${details}.`;
});
// تعاملات بخش نقشه و چرا اسکان مال
const introModal = document.getElementById("introModal");
const mapModal = document.getElementById("mapModal");
const introVideo = document.getElementById("introVideo");

function openFeatureModal(modal) {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeFeatureModal(modal) {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  if (modal === introModal) {
    introVideo.pause();
    introVideo.currentTime = 0;
  }
  if (!document.querySelector(".feature-modal.is-open")) {
    document.body.style.overflow = "";
  }
}

document.querySelector("[data-open-video]")?.addEventListener("click", () => {
  openFeatureModal(introModal);
});

document.querySelector("[data-open-map]")?.addEventListener("click", (event) => {
  event.preventDefault();
  openFeatureModal(mapModal);
});

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", () => {
    document.querySelectorAll(".feature-modal.is-open").forEach(closeFeatureModal);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".feature-modal.is-open").forEach(closeFeatureModal);
  }
});

// دکمه مکان‌یابی فعلاً نقشه را باز می‌کند؛ اتصال GPS/نقشه واقعی در مرحله بعد انجام می‌شود.
document.querySelector(".map-locate")?.addEventListener("click", () => {
  openFeatureModal(mapModal);
});

const featuredSlider = document.getElementById("featuredSlider");
const slideNext = document.getElementById("slideNext");
const slidePrev = document.getElementById("slidePrev");

// علاقه‌مندی‌ها
document.querySelectorAll(".favorite-btn").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("liked");

    button.textContent = button.classList.contains("liked")
      ? "♥"
      : "♡";
  });
});

// حرکت اسلایدر
slideNext.addEventListener("click", () => {
  featuredSlider.scrollBy({
    left: -featuredSlider.clientWidth * 0.8,
    behavior: "smooth"
  });
});

slidePrev.addEventListener("click", () => {
  featuredSlider.scrollBy({
    left: featuredSlider.clientWidth * 0.8,
    behavior: "smooth"
  });
});

document.addEventListener("DOMContentLoaded", () => {

  const slides = document.querySelectorAll(".project-slide");
  const dots = document.querySelectorAll(".project-dots span");
  const nextBtn = document.querySelector(".project-next");
  const prevBtn = document.querySelector(".project-prev");

  let currentSlide = 0;
  let autoSlide;

  function showProject(index) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
  }

  function startAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => {
      showProject(currentSlide + 1);
    }, 5000);
  }

  nextBtn.addEventListener("click", () => {
    showProject(currentSlide + 1);
    startAutoSlide();
  });

  prevBtn.addEventListener("click", () => {
    showProject(currentSlide - 1);
    startAutoSlide();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showProject(index);
      startAutoSlide();
    });
  });

  startAutoSlide();

});

document.addEventListener("DOMContentLoaded", () => {

  // نمایش نرم فوتر هنگام ورود به صفحه
  const footer = document.querySelector(".site-footer");

  if (footer) {
    footer.style.opacity = "0";
    footer.style.transform = "translateY(20px)";
    footer.style.transition = "opacity .8s ease, transform .8s ease";

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          footer.style.opacity = "1";
          footer.style.transform = "translateY(0)";
          observer.disconnect();
        }
      });
    }, { threshold: 0.05 });

    observer.observe(footer);
  }

  // اسکرول نرم برای لینک‌های داخلی فوتر
  document.querySelectorAll(".footer-links a, .footer-logo").forEach(link => {
    link.addEventListener("click", (event) => {
      const target = link.getAttribute("href");

      if (target && target.startsWith("#") && target.length > 1) {
        const section = document.querySelector(target);

        if (section) {
          event.preventDefault();
          section.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }
    });
  });

});