/* ===================================================
   ✨ SIMOPEDI ANIMATION ENGINE v2
   Smooth • Minimalist • Eye-Catching Scroll Animations
   =================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ===============================
     🔹 Fade + Slide on Scroll
     =============================== */
  const scrollElements = document.querySelectorAll("section, .bg-white, .bg-gradient-to-br");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add("animate-fade-slide-up");
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.15 }
  );

  scrollElements.forEach((el, index) => {
    // kasih delay sedikit biar munculnya gak barengan
    el.style.animationDelay = `${index * 0.1}s`;
    observer.observe(el);
  });

  /* ===============================
     🌀 Floating Accessibility Button
     =============================== */
  const accessBtn = document.getElementById("accessibilityBtn");
  if (accessBtn) {
    accessBtn.classList.add("animate-float");
  }

  /* ===============================
     ✨ Hero Section Typing Effect
     =============================== */
  const headerSpan = document.querySelector("h1 span.text-yellow-400");
  if (headerSpan) {
    headerSpan.style.opacity = 0;
    setTimeout(() => {
      headerSpan.animate(
        [
          { opacity: 0, transform: "translateY(20px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 800, fill: "forwards", easing: "ease-out" }
      );
    }, 400);
  }

  /* ===============================
     🌊 Parallax Background Hero
     =============================== */
  const heroBg = document.querySelector("section.relative");
  if (heroBg) {
    window.addEventListener("scroll", () => {
      const offset = window.scrollY * 0.25;
      heroBg.style.transform = `translateY(${offset * 0.1}px)`;
    });
  }

  /* ===============================
     💫 Modal Entry Animation
     =============================== */
  document.querySelectorAll("dialog").forEach((dlg) => {
    dlg.addEventListener("show", () => dlg.classList.add("animate-dialog-in"));
  });

  /* ===============================
     🌟 Card Hover Lift
     =============================== */
  document.querySelectorAll(
    ".shadow-md, .shadow-lg, .shadow-sm"
  ).forEach((card) => {
    card.addEventListener("mouseenter", () => card.classList.add("animate-lift"));
    card.addEventListener("mouseleave", () => card.classList.remove("animate-lift"));
  });
});

/* ===============================
   🧩 Embedded Animation Styles
   =============================== */
const style = document.createElement("style");
style.innerHTML = `
@keyframes fade-slide-up {
  0% { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fade-slide-up {
  opacity: 0;
  animation: fade-slide-up 0.9s ease-out forwards;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.animate-float {
  animation: float 2.5s ease-in-out infinite;
}

@keyframes dialog-in {
  from { opacity: 0; transform: scale(0.9) translateY(15px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.animate-dialog-in {
  animation: dialog-in 0.35s ease-out;
}

.animate-lift {
  transform: translateY(-6px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  transition: all 0.25s ease;
}
`;
document.head.appendChild(style);
