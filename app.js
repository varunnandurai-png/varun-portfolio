import { PROFILE } from "./data/profile.js?v=4";

const state = {
  activeDomain: "All",
  depth: "brief", // "brief" | "full"
  cmdkIndex: 0,
  cmdkItems: []
};

const els = {
  heroEyebrow: document.getElementById("hero-eyebrow"),
  heroHeading: document.getElementById("hero-heading"),
  heroSub: document.getElementById("hero-sub"),
  metricLedger: document.getElementById("metric-ledger"),
  domainFilters: document.getElementById("domain-filters"),
  depthButtons: Array.from(document.querySelectorAll(".depth-btn")),
  experienceList: document.getElementById("experience-list"),
  experienceCount: document.getElementById("experience-count"),
  buildsGrid: document.getElementById("builds-grid"),
  capabilitiesGrid: document.getElementById("capabilities-grid"),
  educationList: document.getElementById("education-list"),
  themeToggle: document.getElementById("theme-toggle"),
  copyEmailBtn: document.getElementById("copy-email-btn"),
  copyEmailText: document.getElementById("copy-email-text"),
  footerCopyEmail: document.getElementById("footer-copy-email"),
  printResumeBtn: document.getElementById("print-resume-btn"),
  drawer: document.getElementById("detail-drawer"),
  drawerEyebrow: document.getElementById("drawer-eyebrow"),
  drawerTitle: document.getElementById("drawer-title"),
  drawerSubtitle: document.getElementById("drawer-subtitle"),
  drawerBody: document.getElementById("drawer-body"),
  drawerFooterActions: document.getElementById("drawer-footer-actions"),
  drawerClose: document.getElementById("drawer-close"),
  openCmdkBtn: document.getElementById("open-cmdk"),
  cmdkDialog: document.getElementById("cmdk-dialog"),
  cmdkInput: document.getElementById("cmdk-input"),
  cmdkResults: document.getElementById("cmdk-results"),
  toast: document.getElementById("toast")
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

let toastTimer = null;
function showToast(message) {
  clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.hidden = false;
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2200);
}

// Theme management synced via <meta name="color-scheme">
function getColorSchemeMeta() {
  return document.querySelector('meta[name="color-scheme"]');
}

function getCurrentScheme() {
  return getColorSchemeMeta()?.content === "dark" ? "dark" : "light";
}

function setColorScheme(scheme) {
  const meta = getColorSchemeMeta();
  if (meta) meta.content = scheme;
  try {
    localStorage.setItem("vn-color-scheme", scheme);
  } catch {}
}

function toggleColorScheme() {
  const next = getCurrentScheme() === "dark" ? "light" : "dark";
  setColorScheme(next);
  showToast(next === "dark" ? "Dark theme on" : "Light theme on");
}

window.addEventListener("storage", (e) => {
  if (e.key === "vn-color-scheme" && (e.newValue === "dark" || e.newValue === "light")) {
    const meta = getColorSchemeMeta();
    if (meta) meta.content = e.newValue;
  }
});

// Fallback for browsers without <dialog closedby="any">
function attachBackdropLightDismiss(dialog) {
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    });
  }
}

function renderHero() {
  els.heroEyebrow.textContent = PROFILE.eyebrow;
  els.heroHeading.textContent = PROFILE.headline;
  els.heroSub.textContent = PROFILE.subheadline;

  els.metricLedger.replaceChildren(
    ...PROFILE.metrics.map((m) => {
      const cell = el("div", "metric-cell");
      cell.append(
        el("span", "metric-value tabular-nums", m.value),
        el("span", "metric-label", m.label),
        el("span", "metric-detail", m.detail)
      );
      return cell;
    })
  );
}

function renderDomainFilters() {
  els.domainFilters.replaceChildren(
    ...PROFILE.domains.map((domain) => {
      const btn = el(
        "button",
        `filter-pill${state.activeDomain === domain ? " is-active" : ""}`,
        domain
      );
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(state.activeDomain === domain));
      btn.addEventListener("click", () => {
        state.activeDomain = domain;
        renderDomainFilters();
        renderExperience();
      });
      return btn;
    })
  );
}

// Small charts and diagrams. Every value comes from the copy in profile.js.
function rangeRow(label, from, to, max, valueText, isAfter) {
  const row = el("div", `range-row${isAfter ? " is-after" : ""}`);
  const track = el("span", "range-track");
  const bar = el("span", "range-bar");
  bar.style.left = `${(from / max) * 100}%`;
  bar.style.width = `${((to - from) / max) * 100}%`;
  track.append(bar);
  row.append(el("span", "range-label", label), track, el("span", "range-value tabular-nums", valueText));
  return row;
}

function figure(title, ...children) {
  const fig = el("div", "role-figure");
  fig.append(el("p", "figure-title", title), ...children);
  return fig;
}

const ROLE_VISUALS = {
  jpmorgan: () => [
    figure(
      "Loan application conversion",
      rangeRow("Before", 2, 3, 8, "2–3%"),
      rangeRow("After", 5, 7, 8, "5–7%", true)
    ),
    figure(
      "Time to finish product discovery",
      rangeRow("Before", 0, 30, 32, "~30 days"),
      rangeRow("After", 0, 17.5, 32, "2–2.5 weeks", true)
    )
  ],
  walmart: () => {
    const scope = el("div", "scope-split");
    const kept = el("div", "scope-in");
    kept.append(el("span", "scope-label", "Built first"), el("span", "scope-item", "Wait-time calculation"));
    const cut = el("div", "scope-out");
    cut.append(el("span", "scope-label", "Left for later"), el("span", "scope-item", "Route and pickup optimisation"));
    scope.append(kept, cut);
    const result = el("p", "scope-result");
    result.append(el("strong", "tabular-nums", "2.5+ min"), document.createTextNode(" off the average wait"));
    return [figure("Store check-in: what went into the first version", scope, result)];
  }
};

function highlightList(role) {
  const ul = el("ul", "role-highlights");
  role.highlights.forEach((h) => ul.append(el("li", "", h)));
  return ul;
}

function renderLeadRole(role) {
  const card = el("article", "lead-role");
  card.id = `role-${role.id}`;
  const copy = el("div", "lead-copy");
  copy.append(
    el("h3", "lead-company", role.company),
    el("p", "lead-position", role.role),
    el("p", "lead-meta tabular-nums", `${role.period}, ${role.location}`),
    el("p", "role-summary", role.briefSummary)
  );
  if (state.depth === "full") copy.append(highlightList(role));
  const btn = el("button", "btn-secondary btn-sm", "View details");
  btn.type = "button";
  btn.setAttribute("aria-label", `View details: ${role.company}, ${role.role}`);
  btn.addEventListener("click", () => openDetailDrawer("role", role));
  copy.append(btn);
  const visual = el("div", "lead-visual");
  visual.append(...(ROLE_VISUALS[role.id]?.() ?? []));
  card.append(copy, visual);
  return card;
}

function renderCompactRole(role) {
  const wrapper = el("article", "role-row");
  wrapper.id = `role-${role.id}`;
  const btn = el("button", "role-trigger");
  btn.type = "button";
  btn.setAttribute("aria-label", `View details: ${role.company}, ${role.role}, ${role.period}`);
  const who = el("span", "compact-who");
  who.append(el("span", "role-company", role.company), el("span", "role-position", role.role));
  btn.append(
    el("span", "role-period tabular-nums", role.period),
    who,
    el("span", "compact-line", role.oneLine),
    el("span", "inspect-cue", "View details")
  );
  btn.addEventListener("click", () => openDetailDrawer("role", role));
  wrapper.append(btn);
  if (state.depth === "full") wrapper.append(highlightList(role));
  return wrapper;
}

function renderExperience() {
  const filtered =
    state.activeDomain === "All"
      ? PROFILE.experience
      : PROFILE.experience.filter((item) => item.domains.includes(state.activeDomain));

  els.experienceCount.textContent = `${filtered.length} ${filtered.length === 1 ? "role" : "roles"} shown`;

  const lead = filtered.filter((r) => r.lead).map(renderLeadRole);
  const rest = filtered.filter((r) => !r.lead);
  const nodes = [...lead];
  if (rest.length) {
    const list = el("div", "timeline-list");
    list.append(...rest.map(renderCompactRole));
    nodes.push(list);
  }
  els.experienceList.replaceChildren(...nodes);
}

function fieldnotesVisual() {
  const fig = el("figure", "project-visual project-shot");
  const img = document.createElement("img");
  img.src = "./assets/ai-fieldnotes.png";
  img.alt = "AI Fieldnotes home screen with search, news outlet and topic filters";
  img.width = 1184;
  img.height = 550;
  img.loading = "lazy";
  fig.append(img);
  return fig;
}

function viditaVisual() {
  const fig = el("figure", "project-visual project-flow");
  const steps = el("ol", "flow-steps");
  [
    ["Build", "One AI agent builds the story"],
    ["Check", "Another agent tests it against the acceptance criteria"],
    ["Approve", "I make the final call"]
  ].forEach(([name, text]) => {
    const li = el("li", "flow-step");
    li.append(el("span", "flow-name", name), el("span", "flow-text", text));
    steps.append(li);
  });
  fig.append(steps, el("figcaption", "flow-return", "If the check fails, it goes back to Build"));
  return fig;
}

const PROJECT_VISUALS = { "ai-fieldnotes": fieldnotesVisual, vidita: viditaVisual };

function renderBuilds() {
  els.buildsGrid.replaceChildren(
    ...PROFILE.builds.map((build) => {
      const card = el("article", "project");
      card.id = `build-${build.id}`;
      const copy = el("div", "project-copy");
      const top = el("div", "project-top");
      top.append(el("h3", "project-name", build.name), el("span", "build-status", build.status));
      const btn = el("button", "btn-secondary btn-sm", "View details");
      btn.type = "button";
      btn.setAttribute("aria-label", `View details: ${build.name}`);
      btn.addEventListener("click", () => openDetailDrawer("build", build));
      copy.append(top, el("p", "build-summary", build.summary), el("p", "project-stack", build.stack.join(", ")), btn);
      card.append(copy, PROJECT_VISUALS[build.id]());
      return card;
    })
  );
}

function renderCapabilitiesAndEducation() {
  els.capabilitiesGrid.replaceChildren(
    ...PROFILE.capabilities.map((cap) => {
      const card = el("div", "cap-card");
      card.append(el("h3", "cap-title", cap.group));
      const ul = el("ul", "cap-list");
      cap.items.forEach((item) => ul.append(el("li", "", item)));
      card.append(ul);
      return card;
    })
  );

  els.educationList.replaceChildren(
    ...PROFILE.education.map((edu) => {
      const item = el("div", "edu-item");
      item.append(
        el("span", "edu-period tabular-nums", edu.period),
        el("span", "edu-cred", edu.credential),
        el("span", "edu-inst", edu.institution)
      );
      return item;
    })
  );
}

function openDetailDrawer(kind, item) {
  const isRole = kind === "role";
  els.drawerEyebrow.textContent = isRole
    ? `${item.period} · ${item.location}`
    : `${item.year} · ${item.tag}`;
  els.drawerTitle.textContent = isRole ? `${item.company} — ${item.role}` : item.name;
  els.drawerSubtitle.textContent = item.drawer.subtitle;

  const frag = document.createDocumentFragment();

  if (item.drawer.outcomes?.length) {
    const outcomes = el("div", "drawer-outcomes");
    item.drawer.outcomes.forEach((o) => {
      const box = el("div", "outcome-box");
      box.append(
        el("span", "outcome-val tabular-nums", o.value),
        el("span", "outcome-lbl", o.label)
      );
      outcomes.append(box);
    });
    frag.append(outcomes);
  }

  if (item.drawer.context) {
    frag.append(el("p", "drawer-context", item.drawer.context));
  }

  item.drawer.tracks.forEach((track) => {
    const sec = el("div");
    sec.append(el("h3", "drawer-track-title", track.title));
    const ul = el("ul", "drawer-track-list");
    track.bullets.forEach((b) => ul.append(el("li", "", b)));
    sec.append(ul);
    frag.append(sec);
  });

  els.drawerBody.replaceChildren(frag);

  const footerFrag = document.createDocumentFragment();
  if (!isRole && item.url) {
    const link = el("a", "btn-secondary btn-sm", "Open on GitHub ↗");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    footerFrag.append(link);
  }
  const doneBtn = el("button", "btn-primary btn-sm", "Done");
  doneBtn.type = "button";
  doneBtn.addEventListener("click", () => els.drawer.close());
  footerFrag.append(doneBtn);
  els.drawerFooterActions.replaceChildren(footerFrag);

  els.drawer.showModal();
  els.drawerBody.scrollTop = 0;
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    if (els.copyEmailText) els.copyEmailText.textContent = "Copied ✓";
    showToast(`Copied ${PROFILE.email}`);
    setTimeout(() => {
      if (els.copyEmailText) els.copyEmailText.textContent = "Copy Email";
    }, 2000);
  } catch {
    showToast(PROFILE.email);
  }
}

// Command Palette (⌘K / /)
function buildCommandList(query) {
  const q = query.trim().toLowerCase();
  const actions = [
    {
      label: "Download Resume (PDF)",
      kind: "Action",
      run: () => {
        const a = document.createElement("a");
        a.href = PROFILE.resumePdfPath;
        a.download = PROFILE.resumePdfLabel;
        a.click();
      }
    },
    {
      label: "Copy Email Address",
      kind: "Action",
      run: () => copyEmail()
    },
    {
      label: `Switch to ${getCurrentScheme() === "dark" ? "Light" : "Dark"} Theme`,
      kind: "Theme",
      run: () => toggleColorScheme()
    },
    {
      label: "Print / Save Clean Resume View",
      kind: "Action",
      run: () => window.print()
    }
  ];

  const roles = PROFILE.experience.map((r) => ({
    label: `${r.company} — ${r.role}`,
    kind: "Experience",
    run: () => {
      document.getElementById(`role-${r.id}`)?.scrollIntoView({ block: "center" });
      openDetailDrawer("role", r);
    }
  }));

  const builds = PROFILE.builds.map((b) => ({
    label: `${b.name} (${b.tag})`,
    kind: "Build",
    run: () => {
      document.getElementById(`build-${b.id}`)?.scrollIntoView({ block: "center" });
      openDetailDrawer("build", b);
    }
  }));

  const all = [...actions, ...roles, ...builds];
  return q ? all.filter((item) => item.label.toLowerCase().includes(q) || item.kind.toLowerCase().includes(q)) : all;
}

function renderCmdkResults() {
  state.cmdkItems = buildCommandList(els.cmdkInput.value);
  if (state.cmdkIndex >= state.cmdkItems.length) state.cmdkIndex = 0;

  if (!state.cmdkItems.length) {
    els.cmdkResults.replaceChildren(el("div", "empty-state", "No matching roles, builds, or actions."));
    return;
  }

  els.cmdkResults.replaceChildren(
    ...state.cmdkItems.map((item, idx) => {
      const btn = el("button", `cmdk-item${idx === state.cmdkIndex ? " is-selected" : ""}`);
      btn.type = "button";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === state.cmdkIndex));
      btn.append(el("span", "", item.label), el("span", "cmdk-item-kind", item.kind));
      btn.addEventListener("click", () => {
        els.cmdkDialog.close();
        item.run();
      });
      return btn;
    })
  );
}

function openCmdk() {
  els.cmdkInput.value = "";
  state.cmdkIndex = 0;
  renderCmdkResults();
  els.cmdkDialog.showModal();
  els.cmdkInput.focus();
}

function bindEvents() {
  els.themeToggle.addEventListener("click", toggleColorScheme);
  els.copyEmailBtn.addEventListener("click", copyEmail);
  els.footerCopyEmail.addEventListener("click", copyEmail);
  els.printResumeBtn.addEventListener("click", () => window.print());

  els.depthButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.depth = btn.dataset.depth;
      els.depthButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderExperience();
    });
  });

  els.drawerClose.addEventListener("click", () => els.drawer.close());
  attachBackdropLightDismiss(els.drawer);
  attachBackdropLightDismiss(els.cmdkDialog);

  els.openCmdkBtn.addEventListener("click", openCmdk);

  const menu = document.getElementById("mobile-menu");
  const menuBtn = document.getElementById("menu-btn");
  menu.addEventListener("toggle", (e) => {
    menuBtn.textContent = e.newState === "open" ? "Close" : "Menu";
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.hidePopover?.()));
  document.getElementById("menu-search").addEventListener("click", () => {
    menu.hidePopover?.();
    openCmdk();
  });
  els.cmdkInput.addEventListener("input", () => {
    state.cmdkIndex = 0;
    renderCmdkResults();
  });

  els.cmdkInput.addEventListener("keydown", (e) => {
    if (!state.cmdkItems.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      state.cmdkIndex = (state.cmdkIndex + 1) % state.cmdkItems.length;
      renderCmdkResults();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      state.cmdkIndex = (state.cmdkIndex - 1 + state.cmdkItems.length) % state.cmdkItems.length;
      renderCmdkResults();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = state.cmdkItems[state.cmdkIndex];
      if (chosen) {
        els.cmdkDialog.close();
        chosen.run();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    const isInput = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      els.cmdkDialog.open ? els.cmdkDialog.close() : openCmdk();
    } else if (e.key === "/" && !isInput && !els.drawer.open && !els.cmdkDialog.open) {
      e.preventDefault();
      openCmdk();
    }
  });
}

// Initialize
renderHero();
renderDomainFilters();
renderExperience();
renderBuilds();
renderCapabilitiesAndEducation();
bindEvents();
