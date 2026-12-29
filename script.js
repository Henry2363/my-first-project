// My details, projects and skills. Everything on the page that changes is up here.

const contact = {
  email: "henryoseiboateng04@gmail.com",

  // Country code first, digits only: 024 123 4567 becomes 233241234567
  whatsapp: "233245669139",

  github: "https://github.com/Henry2363",

  // To receive form messages straight in your inbox, make a free form at
  // https://formspree.io and paste its address here, for example
  // "https://formspree.io/f/abcdwxyz". While this is empty, the form opens
  // the visitor's own email app with the message already written.
  formEndpoint: "",
};

/* To add a project, copy this block, paste it between the [ ] below
   and change the text. Put a comma after each block.

  {
    title: "Project name",
    description: "What it does and who it helps, in one or two sentences.",
    image: "images/my-project.jpg",
    alt: "Short description of the picture",
    tags: ["Python", "Data Analysis"],
    code: "https://github.com/your-username/my-project",
    live: "",
  },

   image      : a file in the images folder (about 1200 x 750 works well)
   tags       : use the same names as in the skills list so the filters match
   code, live : optional links; leave "" to hide them
   The filters and the "See projects" links on the skill cards appear by
   themselves once there is a project here.                                */
const projects = [

];

/* group : the card it sits in
   icon  : a logo name from https://devicon.dev, or "chart" for the bar chart
   color : the logo's colour, shown on a dark tile                           */
const skills = [
  { group: "Programming", name: "Java", text: "Where I learned to think in objects.", icon: "devicon-java-plain", color: "#f8981d" },
  { group: "Programming", name: "Python", text: "My go-to for scripts and data.", icon: "devicon-python-plain", color: "#ffd43b" },
  { group: "Programming", name: "C++", text: "Good for understanding what the computer is really doing.", icon: "devicon-cplusplus-plain", color: "#6ba4e0" },
  { group: "Data", name: "Data Analysis", text: "Cleaning up numbers and finding what they say.", icon: "chart", color: "#8fb0ff" },
  { group: "Web", name: "HTML", text: "The bones of every page I build, this one included.", icon: "devicon-html5-plain", color: "#ff7043" },
  { group: "Web", name: "CSS", text: "Getting things to look right on any screen.", icon: "devicon-css3-plain", color: "#42a5f5" },
  { group: "Web", name: "JavaScript", text: "For making pages actually do something.", icon: "devicon-javascript-plain", color: "#f7df1e" },
  { group: "Design", name: "Adobe Photoshop", text: "Posters, photo edits and trying out layouts.", icon: "devicon-photoshop-plain", color: "#31a8ff" },
];


// ---- page code ----

const $ = (selector) => document.querySelector(selector);

/** Makes text safe to place inside HTML. */
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);


// Navigation
{
  const button = $(".menu-button");
  const menu = $("#nav-links");
  const links = [...menu.querySelectorAll("a")];

  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open);
    button.textContent = open ? "Close" : "Menu";
  };

  button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (event) => event.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      button.focus();
    }
  });

  // Underline the link of the section now on screen.
  const sections = links.map((link) => $(link.getAttribute("href")));
  let waiting = false;

  const markCurrent = () => {
    waiting = false;
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let current = sections.findLastIndex((s) => s.getBoundingClientRect().top <= innerHeight * 0.35);
    if (atBottom) current = sections.length - 1;
    links.forEach((link, i) => {
      if (i === Math.max(current, 0)) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };
  addEventListener("scroll", () => {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(markCurrent);
    }
  }, { passive: true });
  markCurrent();
}


// Projects
const showProjects = (filter) => {
  const matches = projects.filter((p) => filter === "All" || p.tags.includes(filter));

  $("#project-grid").innerHTML = matches.map((project) => {
    const title = escapeHtml(project.title);
    const link = (url, label) =>
      url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${label}<span class="visually-hidden"> for ${title}</span></a>` : "";
    const links = link(project.live, "View live") + link(project.code, "View code");

    return `
      <article class="project">
        <div class="project-image">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.alt)}" loading="lazy" width="1200" height="750">
        </div>
        <div class="project-text">
          <h3>${title}</h3>
          <p>${escapeHtml(project.description)}</p>
          <ul class="tags" aria-label="Technologies">${project.tags.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
          ${links && `<div class="project-links">${links}</div>`}
        </div>
      </article>`;
  }).join("");

  document.querySelectorAll("#filters button").forEach((button) =>
    button.setAttribute("aria-pressed", button.dataset.filter === filter));
  $("#filter-status").textContent = `Showing ${matches.length} of ${projects.length} projects`;
};

{
  const tags = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  $("#filters").innerHTML = tags.map((tag) =>
    `<button type="button" data-filter="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`).join("");
  $("#filters").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) showProjects(button.dataset.filter);
  });

  const empty = projects.length === 0;
  $("#filters").hidden = empty;
  $("#skills-hint").hidden = empty;
  $("#projects-empty").hidden = !empty;
  if (!empty) showProjects("All");
}


// Skills
{
  // Data analysis has no official logo, so it gets a plain bar chart.
  const chart = '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M6 6h5v47h47v5H6zM18 34h9v14h-9zM32 22h9v26h-9zM46 10h9v38h-9z"/></svg>';

  const drawIcon = ({ icon, color }) => `
    <span class="skill-icon" style="color:${escapeHtml(color)}" aria-hidden="true">${
      icon === "chart" ? chart : `<i class="${escapeHtml(icon)}"></i>`}</span>`;

  const skillRow = (skill) => {
    const count = projects.filter((p) => p.tags.includes(skill.name)).length;
    const name = escapeHtml(skill.name);
    return `
      <li class="skill">
        ${drawIcon(skill)}
        <div>
          <h4>${name}</h4>
          <p>${escapeHtml(skill.text)}</p>
          ${count ? `<button type="button" data-skill="${name}">See ${count} project${count > 1 ? "s" : ""}<span class="visually-hidden"> using ${name}</span></button>` : ""}
        </div>
      </li>`;
  };

  const groups = [...new Set(skills.map((skill) => skill.group))];
  $("#skill-groups").innerHTML = groups.map((group) => `
    <section class="card">
      <h3>${escapeHtml(group)}</h3>
      <ul>${skills.filter((skill) => skill.group === group).map(skillRow).join("")}</ul>
    </section>`).join("");

  $("#skill-groups").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    showProjects(button.dataset.skill);
    $("#projects").scrollIntoView();
    $('#filters [aria-pressed="true"]')?.focus({ preventScroll: true });
  });
}


// Contact links and form
{
  const withoutHttps = (url) => url.replace(/^https?:\/\/(www\.)?/, "");
  const channels = [
    ["Email", `mailto:${contact.email}`, contact.email],
    ["WhatsApp", `https://wa.me/${contact.whatsapp}`, `+${contact.whatsapp}`],
    ["GitHub", contact.github, withoutHttps(contact.github)],
  ];
  const icons = {
    Email: '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg>',
    WhatsApp: '<svg viewBox="0 0 24 24"><path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.5 19ZM8.5 10h7M8.5 13.5h4.5"/></svg>',
    GitHub: '<i class="devicon-github-original"></i>',
  };
  const attributes = (url) =>
    `href="${escapeHtml(url)}"${url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}`;

  $("#contact-links").innerHTML = channels.map(([label, url, text]) => `
    <li><a class="card" ${attributes(url)}>
      <span class="contact-icon" aria-hidden="true">${icons[label]}</span>
      <span><span class="contact-label">${label}</span><span class="contact-text">${escapeHtml(text).replace("@", "<wbr>@")}</span></span></a></li>`).join("");

  $("#socials").innerHTML = channels.map(([label, url]) =>
    `<li><a ${attributes(url)} aria-label="${label}" title="${label}">${icons[label]}</a></li>`).join("");

  const form = $("#contact-form");
  const status = $("#form-status");
  const sendButton = form.querySelector('[type="submit"]');
  const fields = [form.elements.name, form.elements.email, form.elements.message];

  const setStatus = (text, type = "ok") => {
    status.textContent = text;
    status.dataset.type = type;
  };

  const errorFor = (field) => {
    if (!field.value.trim()) {
      return { name: "Please add your name.", email: "I need your email so I can reply.", message: "You haven’t written a message yet." }[field.name];
    }
    if (field.type === "email" && !/^\S+@\S+\.\S+$/.test(field.value.trim())) {
      return "That email doesn’t look right. It should be like ama@example.com.";
    }
    return "";
  };

  const check = (field) => {
    const error = errorFor(field);
    $(`#${field.id}-error`).textContent = error;
    field.setAttribute("aria-invalid", Boolean(error));
    return !error;
  };

  const formIsValid = () => {
    const invalid = fields.filter((field) => !check(field));
    invalid[0]?.focus();
    return invalid.length === 0;
  };

  // Follow a link from a click, for email and WhatsApp.
  const openLink = (url, newTab) => {
    const link = Object.assign(document.createElement("a"), { href: url });
    if (newTab) Object.assign(link, { target: "_blank", rel: "noopener" });
    document.body.append(link);
    link.click();
    link.remove();
  };

  const readForm = () => Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));

  // Keep an unsent message if the page is reloaded.
  const saveDraft = () => { try { sessionStorage.setItem("draft", JSON.stringify(readForm())); } catch {} };
  try {
    const draft = JSON.parse(sessionStorage.getItem("draft")) || {};
    fields.forEach((f) => { f.value = draft[f.name] || ""; });
  } catch {}

  fields.forEach((field) => field.addEventListener("input", () => {
    saveDraft();
    if (field.getAttribute("aria-invalid") === "true") check(field);
  }));

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus("");
    if (!formIsValid()) return;
    const { name, email, message } = readForm();

    if (!contact.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      openLink(`mailto:${contact.email}?subject=${subject}&body=${body}`);
      setStatus(`Your email app should open with the message ready to send. If it doesn’t, email me at ${contact.email}.`);
      return;
    }

    sendButton.disabled = true;
    setStatus("Sending…");
    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error(response.status);
      form.reset();
      saveDraft();
      setStatus(`Thanks ${name}, I got your message. I’ll reply by email.`);
    } catch {
      setStatus(`That didn’t send. Check your connection and try again, or email me at ${contact.email}.`, "error");
    } finally {
      sendButton.disabled = false;
    }
  });

  $("#send-whatsapp").addEventListener("click", () => {
    setStatus("");
    if (!formIsValid()) return;
    const { name, email, message } = readForm();
    const text = encodeURIComponent(`Hello Henry, I’m ${name} (${email}).\n\n${message}`);
    openLink(`https://wa.me/${contact.whatsapp}?text=${text}`, true);
    setStatus("WhatsApp should open in a new tab with the message ready to send.");
  });

  $("#year").textContent = new Date().getFullYear();
}


// A highlight glides across the roles, one after the other
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const list = $("#roles");
  const roles = [...list.children];
  roles.forEach((role) => { role.innerHTML = `<span>${role.innerHTML}</span>`; });

  const glider = document.createElement("li");
  glider.className = "glider";
  glider.setAttribute("aria-hidden", "true");
  list.append(glider);

  let current = 0;
  const show = () => {
    const role = roles[current];
    glider.style.width = `${role.offsetWidth}px`;
    glider.style.height = `${role.offsetHeight}px`;
    glider.style.transform = `translate(${role.offsetLeft}px, ${role.offsetTop}px)`;
    roles.forEach((item) => item.classList.toggle("on", item === role));
  };

  setInterval(() => {
    if (list.matches(":hover")) return; // pause under the mouse
    current = (current + 1) % roles.length;
    show();
  }, 1800);

  const rolesObserver = new ResizeObserver(show); // keeps it lined up when the page or font changes
  rolesObserver.observe(list);
  roles.forEach((role) => rolesObserver.observe(role));
}
