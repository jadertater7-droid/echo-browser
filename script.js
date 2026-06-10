document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     🚀 STARTUP SEQUENCE
  ========================= */

  const startup = document.getElementById("startup");
  const status = document.getElementById("status");

  if (startup) {
    setTimeout(() => {
      if (status) status.textContent = "Loading UI...";
    }, 900);

    setTimeout(() => {
      if (status) status.textContent = "Initializing Echo Engine...";
    }, 1800);

    setTimeout(() => {
      startup.style.opacity = "0";
      startup.style.transition = "0.8s ease";

      setTimeout(() => {
        startup.style.display = "none";
      }, 800);
    }, 3000);
  }

  /* =========================
     🔊 CLICK SOUND SYSTEM
  ========================= */

  const clickSound = document.getElementById("clickSound");

  function playClick() {
    if (!clickSound) return;
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {
      // prevents console errors if browser blocks autoplay audio
    });
  }

  // attach sound to all buttons
  document.querySelectorAll(".click-sound").forEach((btn) => {
    btn.addEventListener("click", playClick);
  });

  /* =========================
     🚀 DOWNLOAD FUNCTION
  ========================= */

  window.downloadEcho = function () {
    playClick();

    setTimeout(() => {
      window.location.href = "EchoSetup.exe";
    }, 300);
  };

  /* =========================
     ✨ SCROLL REVEAL ANIMATION
  ========================= */

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* =========================
     🧊 3D MOUSE PARALLAX
  ========================= */

  const mockup = document.querySelector(".mockup");

  if (mockup) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener("mousemove", (e) => {
      const x = (e.clientX - window.innerWidth / 2) / 40;
      const y = (e.clientY - window.innerHeight / 2) / 40;

      targetX = x;
      targetY = y;
    });

    function animate() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      mockup.style.transform =
        `rotateX(${-currentY}deg) rotateY(${currentX}deg)`;

      requestAnimationFrame(animate);
    }

    animate();
  }

});