document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const burger = document.getElementById("burger");
  const navMenu = document.getElementById("navMenu");

  // Sticky navbar shadow
  const handleScrollNavbar = () => {
    if (window.scrollY > 10) {
      navbar.classList.add("navbar--scrolled");
    } else {
      navbar.classList.remove("navbar--scrolled");
    }
  };

  handleScrollNavbar();
  window.addEventListener("scroll", handleScrollNavbar);

  // Burger menu
  if (burger && navMenu) {
    burger.addEventListener("click", () => {
      burger.classList.toggle("navbar__burger--active");
      navMenu.classList.toggle("navbar__nav--open");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        burger.classList.remove("navbar__burger--active");
        navMenu.classList.remove("navbar__nav--open");
      });
    });
  }

  // Smooth scroll for anchor links (for nicer UX)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    });
  });

  // Scroll reveal animations
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("reveal-visible"));
  }

  // Numbers counter
  const numberItems = document.querySelectorAll(".numbers__value[data-target]");
  if ("IntersectionObserver" in window && numberItems.length) {
    const counted = new WeakSet();
    const numbersObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !counted.has(entry.target)) {
            counted.add(entry.target);
            animateCounter(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    numberItems.forEach((item) => numbersObserver.observe(item));
  } else {
    numberItems.forEach((item) => {
      const target = item.getAttribute("data-target");
      if (!target) return;
      item.textContent = target;
    });
  }

  function animateCounter(el) {
    const targetStr = el.getAttribute("data-target");
    if (!targetStr) return;
    const isNumber = /^[0-9]+$/.test(targetStr);
    if (!isNumber) {
      el.textContent = targetStr;
      return;
    }
    const target = parseInt(targetStr, 10);
    const duration = 1600;
    const start = 0;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.floor(start + (target - start) * easeOutCubic(progress));
      el.textContent = value.toLocaleString("ru-RU");
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-item__question");
    if (!questionBtn) return;
    questionBtn.addEventListener("click", () => {
      const isOpen = item.classList.contains("faq-item--open");
      // закрываем остальные
      faqItems.forEach((el) => el.classList.remove("faq-item--open"));
      if (!isOpen) {
        item.classList.add("faq-item--open");
      }
    });
  });

  // Pricing billing toggle
  const billingToggle = document.getElementById("billingToggle");
  const labelMonthly = document.getElementById("label-monthly");
  const labelYearly = document.getElementById("label-yearly");

  function updateBillingLabels(isYearly) {
    if (!labelMonthly || !labelYearly) return;
    if (isYearly) {
      labelMonthly.classList.remove("billing-toggle__label--active");
      labelYearly.classList.add("billing-toggle__label--active");
    } else {
      labelYearly.classList.remove("billing-toggle__label--active");
      labelMonthly.classList.add("billing-toggle__label--active");
    }
  }

  function updatePrices(isYearly) {
    document
      .querySelectorAll(".pricing-card__amount[data-monthly][data-yearly]")
      .forEach((el) => {
        const monthly = el.getAttribute("data-monthly");
        const yearly = el.getAttribute("data-yearly");
        if (!monthly || !yearly) return;
        const value = isYearly ? yearly : monthly;
        const isNumeric = /^[0-9]+$/.test(value);
        el.textContent = isNumeric ? Number(value).toLocaleString("ru-RU") : value;
      });
  }

  if (billingToggle) {
    billingToggle.addEventListener("change", (e) => {
      const isYearly = e.target.checked;
      updateBillingLabels(isYearly);
      updatePrices(isYearly);
    });
    // initial state
    updateBillingLabels(false);
    updatePrices(false);
  }
});

