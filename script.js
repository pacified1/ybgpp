const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
function link(a, cls = "") {
  return `<a class="${cls}" href="${a[1]}">${a[0]}</a>`;
}
function init() {
  const S = SITE;
  $(".topbar-inner").innerHTML =
    `<a href="mailto:${S.contact.email}"><b>Email</b>${S.contact.email}</a><a href="${S.company.website}" target="_blank" rel="noopener"><b>Website</b>${S.company.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>`;
  $(".header-inner").innerHTML =
    `<a class="logo" href="index.html"><img src="${S.company.logo}" alt="${S.company.name} logo"></a><button class="menu" aria-label="Open menu" aria-expanded="false">☰</button><nav>${S.navigation.map((x, i) => `<a class="${i === 0 ? "active" : ""}" href="${x[1]}">${x[0]}</a>`).join("")}</nav>`;
  $(".hero").style.setProperty("--hero-image", `url("${S.hero.background}")`);
  $(".hero .eyebrow").textContent = S.hero.eyebrow;
  $(".hero-title").textContent = S.hero.title;
  $(".hero-highlight").textContent = S.hero.highlight;
  $(".hero-description").textContent = S.hero.description;
  $(".hero-buttons").innerHTML =
    link(S.hero.primary, "btn primary") + link(S.hero.secondary, "btn outline");
  const t = S.trustedClients;
  $(".trusted .eyebrow").textContent = t.eyebrow;
  $(".trusted h2").textContent = t.title;
  $(".trusted .more").innerHTML = link(t.view, "text-link");
  $(".client-track").innerHTML = t.items
    .map(
      (x) =>
        `<article class="client-card"><img src="${x.logo}" alt="${x.name} logo"><span>${x.name}</span></article>`,
    )
    .join("");
  const q = S.quality;
  $(".quality .eyebrow").textContent = q.eyebrow;
  $(".quality h2").textContent = q.title;
  $(".quality-description").textContent = q.description;
  $(".quality .more").innerHTML = link(q.view, "text-link");
  $(".cert-image img").src = q.certification.image;
  $(".cert-image img").alt = q.certification.name;
  $(".certification span").textContent = q.certification.name;
  $(".certification h3").textContent = q.certification.title;
  $(".certification p").textContent = q.certification.description;
  const p = S.products;
  $(".products .eyebrow").textContent = p.eyebrow;
  $(".products h2").textContent = p.title;
  $(".products .section-description").textContent = p.description;
  $(".products .more").innerHTML = link(p.view, "text-link");
  $(".product-track").innerHTML = p.items
    .map(
      (x) =>
        `<article class="card"><div class="card-image"><img src="${x.image}" alt="${x.name}" loading="lazy"></div><div class="card-body"><small>${x.short}</small><h3>${x.name}</h3><p>${x.description}</p><a class="card-link" href="${x.url}">View Product →</a></div></article>`,
    )
    .join("");
  const pr = S.projects;
  $(".projects .eyebrow").textContent = pr.eyebrow;
  $(".projects h2").textContent = pr.title;
  $(".projects .section-description").textContent = pr.description;
  $(".projects .more").innerHTML = link(pr.view, "text-link");
  $(".project-track").innerHTML = pr.items
    .map(
      (x) =>
        `<article class="card project-card"><div class="card-image"><img src="${x.image}" alt="${x.name}" loading="lazy"></div><div class="card-body"><small>${x.category}</small><h3>${x.name}</h3><p>${x.description}</p><a class="card-link" href="${x.url}">View Project →</a></div></article>`,
    )
    .join("");
  const i = S.companyIntro;
  $(".intro .eyebrow").textContent = i.eyebrow;
  $(".intro h2").textContent = i.title;
  $(".intro .lead").textContent = i.lead;
  $(".intro .description").textContent = i.description;
  $(".intro .more").innerHTML = link(i.button, "text-link");
  const w = S.whyUs;
  $(".why .eyebrow").textContent = w.eyebrow;
  $(".why h2").textContent = w.title;
  $(".why-list").innerHTML = w.items
    .map(
      (x) =>
        `<article><b>${x[0]}</b><div><h3>${x[1]}</h3><p>${x[2]}</p></div></article>`,
    )
    .join("");
  $(".cta .eyebrow").textContent = S.cta.eyebrow;
  $(".cta h2").textContent = S.cta.title;
  $(".cta .btn").outerHTML = link(S.cta.button, "btn dark-btn");
  $(".footer-grid").innerHTML =
    `<div><a class="logo footer-logo" href="index.html"><img src="${S.company.logo}" alt="${S.company.name} logo"></a><p>${S.footer.description}</p></div><div><b>QUICK LINKS</b>${S.navigation
      .slice(1, -1)
      .map((x) => `<a href="${x[1]}">${x[0]}</a>`)
      .join(
        "",
      )}</div><div><b>CONTACT</b><a href="tel:${S.contact.phone.replace(/\s/g, "")}">${S.contact.phone}</a><a href="mailto:${S.contact.email}">${S.contact.email}</a><a href="${S.contact.mapUrl}" target="_blank" rel="noopener">${S.contact.address}</a><a href="${S.social.instagram}" target="_blank" rel="noopener">Instagram</a></div>`;
  $(".footer-bottom").innerHTML =
    `<span>© ${new Date().getFullYear()} ${S.company.name}. ${S.footer.copyright}</span><a href="${S.contact.mapUrl}" target="_blank" rel="noopener">Location</a>`;
  $$(".slider").forEach((slider) => {
    const track = $(".track", slider);
    $$("button", slider).forEach((b) =>
      b.addEventListener("click", () =>
        track.scrollBy({
          left:
            Number(b.dataset.dir) *
            (track.firstElementChild?.getBoundingClientRect().width + 10 ||
              300),
          behavior: "smooth",
        }),
      ),
    );
  });
  const menu = $(".menu"),
    nav = $(".header-inner nav");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
  $$("a", nav).forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open")),
  );
  window.addEventListener(
    "scroll",
    () => $(".site-header").classList.toggle("scrolled", scrollY > 24),
    { passive: true },
  );
}
document.addEventListener("DOMContentLoaded", init);


function initInnerPage() {
  const S = SITE;

  // Shared header.
  const nav = $(".header-inner nav");
  if (nav) {
    const current = location.pathname.split("/").pop() || "index.html";
    nav.innerHTML = S.navigation.map((x) => {
      const active = x[1] === current ? "active" : "";
      return `<a class="${active}" href="${x[1]}">${x[0]}</a>`;
    }).join("");
  }

  // Shared footer.
  if ($(".footer-grid")) {
    $(".footer-grid").innerHTML =
      `<div><a class="logo footer-logo" href="index.html"><img src="${S.company.logo}" alt="${S.company.name} logo"></a><p>${S.footer.description}</p></div><div><b>QUICK LINKS</b>${S.navigation
        .slice(1, -1)
        .map((x) => `<a href="${x[1]}">${x[0]}</a>`)
        .join("")}</div><div><b>CONTACT</b><a href="tel:${S.contact.phone.replace(/\s/g, "")}">${S.contact.phone}</a><a href="mailto:${S.contact.email}">${S.contact.email}</a><a href="${S.contact.mapUrl}" target="_blank" rel="noopener">${S.contact.address}</a><a href="${S.social.instagram}" target="_blank" rel="noopener">Instagram</a></div>`;
    $(".footer-bottom").innerHTML =
      `<span>© ${new Date().getFullYear()} ${S.company.name}. ${S.footer.copyright}</span><a href="${S.contact.mapUrl}" target="_blank" rel="noopener">Location</a>`;
  }

  // Topbar.
  if ($(".topbar-inner")) {
    $(".topbar-inner").innerHTML =
      `<a href="mailto:${S.contact.email}"><b>Email</b>${S.contact.email}</a><a href="${S.company.website}" target="_blank" rel="noopener"><b>Website</b>${S.company.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>`;
  }

  // Mobile menu.
  const menu = $(".menu");
  const mobileNav = $(".header-inner nav");
  if (menu && mobileNav) {
    menu.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menu.setAttribute("aria-expanded", open);
    });
    $$("a", mobileNav).forEach((a) =>
      a.addEventListener("click", () => mobileNav.classList.remove("open"))
    );
  }

  window.addEventListener(
    "scroll",
    () => $(".site-header")?.classList.toggle("scrolled", scrollY > 24),
    { passive: true }
  );

  // Page-specific rendering.
  if (document.body.classList.contains("clients-page")) {
    const items = S.trustedClients.items || [];
    $(".client-directory-grid").innerHTML = items.map((x, i) =>
      `<article class="client-directory-card">
        <div class="client-directory-logo"><img src="${x.logo}" alt="${x.name} logo" loading="lazy"></div>
        <div class="client-directory-number">${String(i + 1).padStart(2, "0")}</div>
        <h3>${x.name}</h3>
        <p>Project partner</p>
      </article>`
    ).join("");

    $(".client-values").innerHTML = (S.clientsPage?.values || []).map(x =>
      `<article><b>${x[0]}</b><div><h3>${x[1]}</h3><p>${x[2]}</p></div></article>`
    ).join("");

    $(".cta .btn").href = S.cta.button[1];
  }

  if (document.body.classList.contains("projects-page")) {
    const items = S.projects?.items || [];
    const featured = items[0];

    if (featured && $(".project-feature")) {
      $(".project-feature").innerHTML = `
        <div class="project-feature-image">
          <img src="${featured.image}" alt="${featured.name}" loading="eager">
          <span>${featured.category}</span>
        </div>
        <div class="project-feature-content">
          <p class="eyebrow">FEATURED PROJECT</p>
          <div class="project-number">01</div>
          <h2>${featured.name}</h2>
          <p class="project-location">${featured.location || "Location to be added"}</p>
          <p>${featured.description}</p>
          <a class="card-link" href="${featured.url}">Project Details →</a>
        </div>`;
    }

    const gridItems = items.slice(1);
    if ($(".project-directory-grid")) {
      $(".project-directory-grid").innerHTML = gridItems.map((x, i) => `
        <article class="project-directory-card">
          <div class="project-directory-image">
            <img src="${x.image}" alt="${x.name}" loading="lazy">
            <span>${x.category}</span>
          </div>
          <div class="project-directory-body">
            <div class="project-directory-top">
              <span>${String(i + 2).padStart(2, "0")}</span>
              <small>${x.location || "Location to be added"}</small>
            </div>
            <h3>${x.name}</h3>
            <p>${x.description}</p>
            <a class="card-link" href="${x.url}">View Project →</a>
          </div>
        </article>`).join("");
    }

    if ($(".projects-page-eyebrow")) $(".projects-page-eyebrow").textContent = S.projects.eyebrow;
    if ($(".projects-page-title")) $(".projects-page-title").textContent = "Projects built around real requirements.";
    if ($(".projects-page-description")) $(".projects-page-description").textContent =
      "Explore selected applications of our formwork, scaffolding and access systems across demanding construction environments.";
    if ($(".projects-page-cta")) $(".projects-page-cta").href = S.cta.button[1];
  }

  if (document.body.classList.contains("career-page")) {
    $(".career-value-list").innerHTML = (S.careerPage?.values || []).map(x =>
      `<article><b>${x[0]}</b><div><h3>${x[1]}</h3><p>${x[2]}</p></div></article>`
    ).join("");

    $(".career-grid").innerHTML = (S.careerPage?.openings || []).map((x, i) =>
      `<article class="career-card">
        <div class="career-card-top"><span>${String(i + 1).padStart(2, "0")}</span><small>${x.type}</small></div>
        <h3>${x.title}</h3>
        <p class="career-location">${x.location}</p>
        <p>${x.description}</p>
        <a class="card-link" href="mailto:${S.contact.email}?subject=Career Application - ${encodeURIComponent(x.title)}">Apply for this role →</a>
      </article>`
    ).join("");

    const apply = $(".career-apply-btn");
    if (apply) {
      apply.href = `mailto:${S.contact.email}?subject=Career Enquiry`;
    }
  }
}

if (document.body.classList.contains("inner-page")) {
  document.addEventListener("DOMContentLoaded", initInnerPage);
}
