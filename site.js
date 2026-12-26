/* ============================================================================
   SITE.JS  -  builds every page from content.js
   You shouldn't need to edit this file to update your content.
   ========================================================================== */

const page = document.body.dataset.page; // home | projects | art | project
const main = document.querySelector("main");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Small helpers ------------------------------------------------- */

// Makes text safe to place in HTML (so characters like & and < just work)
const esc = (text = "") =>
  String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Turns text with blank lines into separate paragraphs
const paragraphs = (text = "") =>
  text.trim().split(/\n\s*\n/).map((p) => `<p>${esc(p)}</p>`).join("");

// An image with a labelled grey box behind it until the file exists
const picture = (src, alt, kind) => `
  <span class="media">
    <span class="media-label"><b>${esc(kind)}</b><span>Add ${esc(src)}</span></span>
    <img src="${esc(src)}" alt="${esc(alt)}">
  </span>`;

// A work's looping video, with its cover image underneath.
// No video? The cover image shows. No cover either? The grey box shows.
const demo = (w, kind, alt, attributes) => `
  <span class="media">
    <span class="media-label"><b>${esc(kind)}</b>
      ${w.video ? `<span>Add ${esc(w.video)}</span><span>or, for a still image,</span>` : ""}
      <span>Add ${esc(w.cover)}</span></span>
        ${[].concat(w.cover).map((src, i, all) =>
      `<img src="${esc(src)}" alt="${i ? "" : esc(alt)}" class="${all.length > 1 ? "slide" : ""} ${i ? "" : "on"}">`).join("")}
    ${w.video ? `<video src="${esc(w.video)}" muted loop playsinline ${attributes}></video>` : ""}
  </span>`;

// Reveal an image or video only once it has actually loaded
const reveal = (e) => e.target.closest?.(".media")?.classList.add("loaded");
document.addEventListener("load", reveal, true);
document.addEventListener("loadeddata", reveal, true);

const icons = {
  email: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM3 5l9 8 9-8M3 19l6.5-8M21 19l-6.5-8"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3zM7.5 10.5V17M7.5 7v.5M11.5 17v-6.5M11.5 13.5c0-3.5 5-3.5 5 0V17"/></svg>`,
  left: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>`,
  right: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`,
  close: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>`,
};

/* ---------- Contact links (all open in a new tab) ------------------------- */

const emailLink = SITE.emailOpensIn === "gmail"
  ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}`
  : `mailto:${SITE.email}`;
const newTab = (url) => `href="${esc(url)}" target="_blank" rel="noopener"`;

/* ---------- Sidebar (on every page) --------------------------------------- */

const work = page === "project"
  ? WORKS.find((w) => w.id === new URLSearchParams(location.search).get("id"))
  : null;
const activeSection = work ? work.section : page;

const navLink = (href, label, key) =>
  `<a href="${href}" data-nav="${key}" ${activeSection === key ? 'aria-current="page"' : ""}>${label}</a>`;

document.querySelector(".sidebar").innerHTML = `
  <a class="sidebar-name" href="index.html">${esc(SITE.name)}</a>
  <button class="menu-button" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
  <div class="menu" id="menu">
    <nav aria-label="Main">
      ${navLink("projects.html", "Projects", "projects")}
      ${navLink("art.html", "Artwork", "art")}
      ${navLink("index.html#about", "About", "about")}
    </nav>
    <div class="contact">
      <div class="contact-icons">
        <a ${newTab(emailLink)} aria-label="Email">${icons.email}</a>
        <a ${newTab(SITE.linkedin)} aria-label="LinkedIn">${icons.linkedin}</a>
      </div>
      <a class="resume-button" ${newTab(SITE.resume)}>Resume</a>
    </div>
  </div>`;

const menuButton = document.querySelector(".menu-button");
const setMenu = (open) => {
  document.querySelector(".sidebar").classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
};
menuButton.onclick = () => setMenu(menuButton.getAttribute("aria-expanded") !== "true");

/* ---------- List of works (Home, Projects, Art) --------------------------- */

const workList = (works) => works.length
  ? `<div class="work-list">${works.map((w) => `
      <article class="work">
        <div class="work-info">
          <h2><a href="project.html?id=${encodeURIComponent(w.id)}">${esc(w.title)}</a></h2>
          <p>${esc(w.summary)}</p>
          <ul class="tags">${w.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </div>
        ${demo(w, "Thumbnail", "", `aria-hidden="true" tabindex="-1" preload="${reducedMotion ? "auto" : "none"}"`)}
      </article>`).join("")}</div>`
  : `<p>Nothing here yet.</p>`;

// Thumbnail videos load and play only while they're on screen, to keep pages fast.
// They stay still for visitors who have "Reduce motion" turned on.
function startThumbnails() {
  const videos = main.querySelectorAll(".work video");
  videos.forEach((v) => { v.muted = true; });
  if (reducedMotion) return;
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        // If the browser blocks autoplay (e.g. Low Power Mode), still load the first frame
        target.play().catch((err) => {
          if (err.name === "NotAllowedError") { target.preload = "auto"; target.load(); }
        });
      }
      else target.pause();
    }
  }, { rootMargin: "150px" });
  videos.forEach((v) => watcher.observe(v));
}

/* ---------- Gallery (used for both Mid-Fi and Final) ---------------------- */

const galleries = {};
const gallery = (key, heading, images, title) => {
  if (!images?.length) return "";
  galleries[key] = images.map((src, i) => ({
    src, kind: `${heading} ${i + 1}`, alt: `${title}, ${heading.toLowerCase()} image ${i + 1}`,
  }));
  return `
    <section class="gallery" data-gallery="${key}" aria-label="${heading}">
      <div class="gallery-head">
        <h2>${heading}</h2>
        <div class="gallery-controls">
          <span class="gallery-count" aria-live="polite"></span>
          <button type="button" class="arrow" data-step="-1" aria-label="Previous images">${icons.left}</button>
          <button type="button" class="arrow" data-step="1" aria-label="Next images">${icons.right}</button>
        </div>
      </div>
      <div class="gallery-track">
        ${galleries[key].map((g, i) => `
          <button type="button" class="thumb" data-index="${i}" aria-label="Enlarge ${esc(g.alt)}">
            ${picture(g.src, "", g.kind)}
          </button>`).join("")}
      </div>
    </section>`;
};

function startGallery(el) {
  const track = el.querySelector(".gallery-track");
  const [prev, next] = el.querySelectorAll(".arrow");
  const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
  const batch = () => track.clientWidth + gap();

  const update = () => {
    const perBatch = Math.max(1, Math.round(batch() / (track.children[0].offsetWidth + gap())));
    const total = Math.ceil(track.children.length / perBatch);
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const current = atEnd ? total : Math.round(track.scrollLeft / batch()) + 1;
    el.querySelector(".gallery-controls").hidden = total <= 1;
    el.querySelector(".gallery-count").textContent = `${current} / ${total}`;
    prev.disabled = track.scrollLeft < 4;
    next.disabled = atEnd;
  };
  for (const arrow of [prev, next]) {
    arrow.onclick = () => track.scrollBy({
      left: arrow.dataset.step * batch(),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(track);

  track.onclick = (e) => {
    const thumb = e.target.closest(".thumb");
    if (thumb) openPreview(el.dataset.gallery, Number(thumb.dataset.index));
  };
}

/* ---------- Large preview (opens when a gallery image is clicked) --------- */

let openPreview = () => {};
function startPreview() {
  const box = document.createElement("dialog");
  box.className = "preview";
  box.setAttribute("aria-label", "Image preview");
  box.innerHTML = `
    <button type="button" class="arrow preview-close" aria-label="Close">${icons.close}</button>
    <button type="button" class="arrow preview-prev" aria-label="Previous image">${icons.left}</button>
    <div class="preview-image"></div>
    <button type="button" class="arrow preview-next" aria-label="Next image">${icons.right}</button>
    <p class="preview-count" aria-live="polite"></p>`;
  document.body.append(box);

  let list = [], index = 0;
  const show = (i) => {
    index = (i + list.length) % list.length;
    const g = list[index];
    box.querySelector(".preview-image").innerHTML = picture(g.src, g.alt, g.kind);
    box.querySelector(".preview-count").textContent = `${index + 1} / ${list.length}`;
    box.classList.toggle("single", list.length < 2);
  };
  openPreview = (key, i) => { list = galleries[key]; show(i); box.showModal(); };

  box.querySelector(".preview-prev").onclick = () => show(index - 1);
  box.querySelector(".preview-next").onclick = () => show(index + 1);
  box.onkeydown = (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  };
  // Close with the X, the Esc key, or by clicking anywhere outside the image
  box.onclick = (e) => {
    if (e.target.closest(".preview-close") || !e.target.closest("button, .media")) box.close();
  };
}

/* ---------- HOME ---------------------------------------------------------- */

if (page === "home") {
  document.title = SITE.name;
  main.innerHTML = `
    <header class="home-head">
      <h1>${esc(SITE.name)}</h1>
      <p>${esc(SITE.homeSubtitle)}</p>
    </header>
    ${workList(WORKS.filter((w) => w.featured))}
    <section class="about" id="about">
      <div class="about-card">
        <h2>${esc(SITE.aboutHeading)}</h2>
        ${paragraphs(SITE.aboutText)}
      </div>
      ${picture(SITE.aboutPhoto, `Portrait of ${SITE.name}`, "Portrait")}
    </section>
    <footer class="footer">
      <p class="footer-name">${esc(SITE.name)}</p>
      <ul>
        <li><a ${newTab(emailLink)}>Email</a></li>
        <li><a ${newTab(SITE.linkedin)}>LinkedIn</a></li>
        <li><a ${newTab(SITE.resume)}>Resume</a></li>
      </ul>
    </footer>`;

  const about = document.getElementById("about");
  const goToAbout = (behavior) => about.scrollIntoView({ behavior });

  // Arriving from another page through the About button
  if (location.hash === "#about") {
    goToAbout("instant");
    document.fonts.ready.then(() => goToAbout("instant"));
  }

  // Already on the homepage: glide there instead of reloading
  const glide = reducedMotion ? "auto" : "smooth";
  document.querySelector('[data-nav="about"]').onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setMenu(false);
    history.replaceState(null, "", "#about");
    goToAbout(glide);
  };
  document.querySelector(".sidebar-name").onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setMenu(false);
    history.replaceState(null, "", location.pathname);
    scrollTo({ top: 0, behavior: glide });
  };
}

/* ---------- PROJECTS and ART ---------------------------------------------- */

if (page === "projects" || page === "art") {
  const heading = page === "art" ? "Artwork" : "Projects";
  document.title = `${heading} | ${SITE.name}`;
  main.innerHTML = `
    <h1 class="page-title">${heading}</h1>
    ${workList(WORKS.filter((w) => w.section === page))}`;
}

if (page !== "project") startThumbnails();

/* ---------- PROJECT FOCUS SCREEN (same layout for every work) ------------- */

if (page === "project" && !work) {
  main.innerHTML = `
    <h1 class="page-title">Project not found</h1>
    <p><a href="index.html">Back to the homepage</a></p>`;
}

if (work) {
  document.title = `${work.title} | ${SITE.name}`;
  main.innerHTML = `
    <article class="project">
      <h1 class="page-title">${esc(work.title)}</h1>
      <div class="project-fact"><h2>Duration</h2><p>${esc(work.duration)}</p></div>
      <div class="project-fact"><p>${esc(work.organization)}</p></div>

      <div class="project-video">
        ${demo(work, "Looping demo video", work.title,
          `${reducedMotion ? "" : "autoplay"} aria-label="${esc(work.title)} demo"`)}
        <button type="button" class="video-toggle" hidden>Pause</button>
      </div>

            ${gallery("midfi", work.midFiHeading || "Process", work.midFiImages, work.title)}
      <div class="project-text">${paragraphs(work.midFiText)}</div>

      ${gallery("final", "Final", work.finalImages, work.title)}
      <div class="project-text">${paragraphs(work.finalText)}</div>
    </article>`;

  const video = main.querySelector("video");
  if (video) {
    const toggle = main.querySelector(".video-toggle");
    const label = () => { toggle.textContent = video.paused ? "Play" : "Pause"; };
    video.muted = true; // browsers only allow autoplay when the video is silent
    video.onplay = video.onpause = label;
    video.onloadeddata = () => { toggle.hidden = false; label(); };
    toggle.onclick = () => (video.paused ? video.play() : video.pause());
  }

  startPreview();
  main.querySelectorAll(".gallery").forEach(startGallery);
}

/* ---------- Thumbnail slideshow (when "cover" is a list of images) -------- */

const SLIDE_SECONDS = 4; // how long each image stays on screen

if (!reducedMotion) {
  main.querySelectorAll(".media").forEach((box) => {
    const slides = [...box.querySelectorAll(".slide")];
    if (slides.length < 2) return;
    setInterval(() => {
      if (box.querySelector("video")?.readyState >= 2) return; // a video is playing instead
      const ready = slides.filter((img) => img.naturalWidth);  // skips missing files
      if (!ready.length) return;
      const now = ready.findIndex((img) => img.classList.contains("on"));
      const next = ready[(now + 1) % ready.length];
      slides.forEach((img) => img.classList.toggle("on", img === next));
    }, SLIDE_SECONDS * 1000);
  });
}

/* ---------- Previous / next project arrows (project pages only) ----------- */

const siblings = work ? WORKS.filter((w) => w.section === work.section) : [];
if (siblings.length > 1) {
  const here = siblings.indexOf(work);
  const projectArrow = (step, icon, label) => {
       const w = siblings[(here + step + siblings.length) % siblings.length];
    const text = esc(`${label}: ${w.title}`);
    return `<a class="arrow" href="project.html?id=${encodeURIComponent(w.id)}" aria-label="${text}" title="${text}">${icon}</a>`;
  };
  main.insertAdjacentHTML("beforeend", `
    <nav class="project-nav" aria-label="More projects">
      ${projectArrow(-1, icons.left, "Previous project")}
      ${projectArrow(1, icons.right, "Next project")}
    </nav>`);
}