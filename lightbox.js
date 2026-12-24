(() => {
  const dialog = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = dialog.querySelector(".lightbox-close");
  const prevBtn = dialog.querySelector(".lightbox-prev");
  const nextBtn = dialog.querySelector(".lightbox-next");

  let activeGroup = [];
  let activeIndex = 0;

  function render() {
    const img = activeGroup[activeIndex];
    if (!img) return;
    lightboxImg.src = img.dataset.full || img.getAttribute("src");
    lightboxImg.alt = img.alt || "";
    const projectTitle = img.closest(".project")?.querySelector(".project-title")?.textContent?.trim();
    const caption = img.dataset.caption;
    lightboxCaption.textContent = caption ? `${projectTitle} — ${caption}` : (projectTitle || "");

    const showNav = activeGroup.length > 1;
    prevBtn.hidden = !showNav;
    nextBtn.hidden = !showNav;
  }

  function open(img) {
    const gallery = img.closest("[data-gallery]");
    activeGroup = gallery ? Array.from(gallery.querySelectorAll("img")) : [img];
    activeIndex = Math.max(0, activeGroup.indexOf(img));
    render();
    dialog.showModal();
  }

  function step(delta) {
    if (activeGroup.length <= 1) return;
    activeIndex = (activeIndex + delta + activeGroup.length) % activeGroup.length;
    render();
  }

  document.querySelectorAll(".media-frame img").forEach((img) => {
    img.addEventListener("click", () => open(img));
  });

  closeBtn.addEventListener("click", () => dialog.close());
  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  // Top bar scroll progress indicator
  const progressBar = document.getElementById("scroll-progress");
  if (progressBar) {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  }
})();
