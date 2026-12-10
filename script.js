(() => {
  document.documentElement.classList.add("js-reveal");

  const opening = document.getElementById("opening");
  const openButton = document.getElementById("openInvitation");
  const audio = document.getElementById("weddingAudio");
  const audioToggle = document.getElementById("audioToggle");
  const audioLabel = document.getElementById("audioLabel");

  async function playMusic() {
    try {
      await audio.play();
      audioToggle.classList.add("playing");
      audioToggle.setAttribute("aria-label", "Jeda musik latar");
      audioLabel.textContent = "Jeda Musik";
    } catch (error) {
      audioToggle.classList.remove("playing");
      audioLabel.textContent = "Putar Musik";
    }
  }
  function pauseMusic() {
    audio.pause();
    audioToggle.classList.remove("playing");
    audioToggle.setAttribute("aria-label", "Putar musik latar");
    audioLabel.textContent = "Putar Musik";
  }

  // Musik dimulai setelah interaksi pertama, mengikuti aturan autoplay browser.
  openButton.addEventListener("click", () => {
    opening.classList.add("closed");
    playMusic();
    setTimeout(() => opening.remove(), 900);
  });
  audioToggle.addEventListener("click", () => {
    if (audio.paused) playMusic(); else pauseMusic();
  });
  audio.addEventListener("ended", () => { if (!audio.loop) pauseMusic(); });

  // Animasi muncul bertahap ketika elemen masuk ke area layar.
  const revealTargets = document.querySelectorAll(
    ".section .eyebrow, .section h2, .section h3, .section p, .section .date-card, .section .countdown, .section .arabic-quote, .section .quote-translation, .section .button"
  );
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index % 5, 4) * 75}ms`;
      observer.observe(el);
    });
  } else {
    revealTargets.forEach(el => el.classList.add("is-visible"));
  }

  // Countdown ke 14 Desember 2026 pukul 09.00 WIB (UTC+7).
  const eventDate = new Date("2026-12-14T09:00:00+07:00").getTime();
  const fields = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };
  function updateCountdown() {
    const distance = eventDate - Date.now();
    if (distance <= 0) {
      Object.values(fields).forEach(el => { if (el) el.textContent = "0"; });
      return;
    }
    if (fields.days) fields.days.textContent = Math.floor(distance / 86400000);
    if (fields.hours) fields.hours.textContent = Math.floor((distance % 86400000) / 3600000);
    if (fields.minutes) fields.minutes.textContent = Math.floor((distance % 3600000) / 60000);
    if (fields.seconds) fields.seconds.textContent = Math.floor((distance % 60000) / 1000);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  const shareButton = document.getElementById("shareButton");
  shareButton.addEventListener("click", async () => {
    const shareData = {
      title: "Undangan Pernikahan Desi & Hasan",
      text: "Dengan memohon rahmat dan ridha Allah ﷻ, kami mengundang Anda untuk hadir di pernikahan Desi & Hasan, Senin 14 Desember 2026 pukul 09.00 WIB di Kemili, Aceh Tengah.",
      url: window.location.href
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        shareButton.textContent = "Link berhasil disalin ✓";
      } else window.prompt("Salin link undangan ini:", window.location.href);
    } catch (err) {
      if (err.name !== "AbortError") window.prompt("Salin link undangan ini:", window.location.href);
    }
  });
})();
