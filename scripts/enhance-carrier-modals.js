/**
 * Carrier modal layout builder
 *
 * Runs on DOMContentLoaded and restructures every carrier "View Details" modal
 * (ids come from carriers-data.js -> modalId) into:
 *
 *   1. Quick facts   - phone / TTY / group numbers / note, from carriers-data.js
 *   2. Quick actions - Find a Provider, Visit Website, Member Portal buttons
 *   3. Sections      - the carrier component's existing <h4> + <li> list, regrouped
 *                      into labeled sections (open enrollment is featured; links get
 *                      a type tag such as PDF / Video / Website).
 *
 * The per-carrier component files (scripts/components/carriers/*.js) are NOT edited.
 * Their rendered markup is read, regrouped, and the original <a> elements are moved
 * (not recreated), so hrefs and targets stay exactly as authored there.
 *
 * Requires: carriers-data.js (carriersData) loaded first. Styles: css/main.css
 * ("CARRIER MODAL LAYOUT" block, classes prefixed cm-).
 */
document.addEventListener("DOMContentLoaded", function () {
  if (typeof carriersData === "undefined") return;

  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );

  /* ---------- link type detection ---------- */
  function kindOf(a) {
    const href = (a.getAttribute("href") || "").toLowerCase();
    const path = href.split(/[?#]/)[0];
    if (href.startsWith("tel:")) return { label: "Call", icon: "bx-phone", cls: "call" };
    if (href.startsWith("mailto:")) return { label: "Email", icon: "bx-envelope", cls: "web" };
    if (/\.(mp4|mov|m4v|webm)$/.test(path)) return { label: "Video", icon: "bxs-movie-play", cls: "video" };
    if (/\.(pptx?|ppsx)$/.test(path)) return { label: "Slides", icon: "bx-slideshow", cls: "slides" };
    if (/\.pdf$/.test(path)) return { label: "PDF", icon: "bxs-file-pdf", cls: "pdf" };
    if (/\.(docx?|xlsx?)$/.test(path)) return { label: "Document", icon: "bxs-file", cls: "pdf" };
    return { label: "Website", icon: "bx-link-external", cls: "web" };
  }

  function sectionIcon(title) {
    if (/open enrollment|presentation/i.test(title)) return "bx-slideshow";
    if (/contact/i.test(title)) return "bx-phone";
    if (/card/i.test(title)) return "bx-id-card";
    if (/member|portal/i.test(title)) return "bx-user-circle";
    if (/student|vision|hearing|omada|benefit/i.test(title)) return "bx-heart";
    return "bx-folder-open";
  }

  /* make an anchor safe + accessible once it is moved into the new layout */
  function prepAnchor(a) {
    a.className = "cm-anchor";
    if (a.getAttribute("target") === "_blank") {
      a.setAttribute("rel", "noopener noreferrer");
      if (!a.querySelector(".visually-hidden")) {
        const hint = document.createElement("span");
        hint.className = "visually-hidden";
        hint.textContent = " (opens in a new tab)";
        a.appendChild(hint);
      }
    }
    a.querySelectorAll(":scope > i").forEach((i) => i.remove());
    return a;
  }

  /* ---------- 1 + 2: quick facts and actions (from carriers-data.js) ---------- */
  function buildFacts(carrier, skipPortal) {
    const c = carrier.contact || {};
    const tiles = [];
    if (c.phone)
      tiles.push(`
        <div class="cm-fact">
          <span class="cm-fact-icon" aria-hidden="true"><i class="bx bx-phone"></i></span>
          <div><span class="cm-fact-label">Member services</span>
          <a class="cm-fact-value cm-fact-link" href="${esc(c.phoneLink)}">${esc(c.phone)}</a></div>
        </div>`);
    if (c.phoneTTY)
      tiles.push(`
        <div class="cm-fact">
          <span class="cm-fact-icon" aria-hidden="true"><i class="bx bx-conversation"></i></span>
          <div><span class="cm-fact-label">TTY</span>
          <a class="cm-fact-value cm-fact-link" href="tel:${esc(c.phoneTTY.replace(/[^0-9]/g, ""))}">${esc(c.phoneTTY)}</a></div>
        </div>`);
    if (c.groupNumbers && c.groupNumbers.toLowerCase() !== "n/a")
      tiles.push(`
        <div class="cm-fact">
          <span class="cm-fact-icon" aria-hidden="true"><i class="bx bx-id-card"></i></span>
          <div><span class="cm-fact-label">Group number(s)</span>
          <span class="cm-fact-value">${esc(c.groupNumbers)}</span></div>
        </div>`);
    if (c.note)
      tiles.push(`
        <div class="cm-fact">
          <span class="cm-fact-icon" aria-hidden="true"><i class="bx bx-info-circle"></i></span>
          <div><span class="cm-fact-label">Note</span>
          <span class="cm-fact-value">${esc(c.note)}</span></div>
        </div>`);

    const buttons = [];
    const ext = 'target="_blank" rel="noopener noreferrer"';
    const hint = '<span class="visually-hidden"> (opens in a new tab)</span>';
    if (carrier.providerSearch)
      buttons.push(`<a class="cm-btn cm-btn-primary" href="${esc(carrier.providerSearch.url)}" ${ext}><i class="bx bx-search-alt" aria-hidden="true"></i>${esc(carrier.providerSearch.text)}${hint}</a>`);
    if (c.memberPortal && !skipPortal)
      buttons.push(`<a class="cm-btn cm-btn-secondary" href="${esc(c.memberPortal)}" ${ext}><i class="bx bx-log-in-circle" aria-hidden="true"></i>Member Portal Login${hint}</a>`);
    if (c.website)
      buttons.push(`<a class="cm-btn cm-btn-secondary" href="${esc(c.website)}" ${ext}><i class="bx bx-link-external" aria-hidden="true"></i>${esc(c.websiteText || "Visit Website")}${hint}</a>`);

    const el = document.createElement("section");
    el.className = "cm-summary";
    el.setAttribute("aria-label", `${carrier.name} contact information`);
    el.innerHTML = `
      ${carrier.badge ? `<p class="cm-notice" role="note"><i class="bx bx-error-circle" aria-hidden="true"></i>${esc(carrier.badge.trim())}</p>` : ""}
      ${tiles.length ? `<div class="cm-facts">${tiles.join("")}</div>` : ""}
      ${buttons.length ? `<div class="cm-actions">${buttons.join("")}</div>` : ""}`;
    return el;
  }

  /* ---------- 3: regroup the component's flat <ul class="content-list"> ---------- */
  function groupList(ul) {
    const groups = [];
    let cur = null;
    Array.from(ul.children).forEach((node) => {
      if (node.tagName === "H4") {
        cur = { title: node.textContent.replace(/\s+/g, " ").trim(), items: [] };
        groups.push(cur);
      } else if (node.tagName === "LI") {
        if (!cur) groups.push((cur = { title: "Resources", items: [] }));
        cur.items.push(node);
      }
    });
    return groups;
  }

  function featureTile(li) {
    const a = li.querySelector("a");
    const k = kindOf(a);
    // the slideshow link is often a PDF, so judge by wording as well as file type
    const text = a.textContent;
    const kind = /record|video/i.test(text) ? { label: "Video", icon: "bxs-movie-play" }
      : /slide/i.test(text) ? { label: "Slides", icon: "bx-slideshow" }
      : k;
    const tile = document.createElement("li");
    tile.className = "cm-feature";
    tile.innerHTML = `<span class="cm-feature-icon" aria-hidden="true"><i class="bx ${kind.icon}"></i></span>
      <span class="cm-feature-body"></span><span class="cm-tag">${kind.label}</span>`;
    tile.querySelector(".cm-feature-body").appendChild(prepAnchor(a));
    return tile;
  }

  function linkRow(li) {
    const a = li.querySelector("a");
    const k = kindOf(a);
    const row = document.createElement("li");
    row.className = `cm-link cm-kind-${k.cls}`;
    row.innerHTML = `<span class="cm-link-icon" aria-hidden="true"><i class="bx ${k.icon}"></i></span>
      <span class="cm-link-body"></span><span class="cm-tag">${k.label}</span>`;
    row.querySelector(".cm-link-body").appendChild(prepAnchor(a));
    return row;
  }

  function factRow(li) {
    // text-only line like "RxBIN: 003858" -> label / value pair
    const text = li.textContent.replace(/\s+/g, " ").trim();
    const m = text.match(/^([^:]{1,30}):\s*(.+)$/);
    const row = document.createElement("li");
    row.className = "cm-pair";
    row.innerHTML = m
      ? `<span class="cm-pair-label">${esc(m[1])}</span><span class="cm-pair-value">${esc(m[2])}</span>`
      : `<span class="cm-pair-value">${esc(text)}</span>`;
    return row;
  }

  function complexItem(li) {
    // e.g. Davis Vision's expandable article: keep as-is, full width
    const row = document.createElement("li");
    row.className = "cm-complex";
    while (li.firstChild) row.appendChild(li.firstChild);
    return row;
  }

  function buildSection(group, index, modalId) {
    const isFeature = /open enrollment|presentation/i.test(group.title);
    const sec = document.createElement("section");
    sec.className = "cm-section" + (isFeature ? " cm-section-feature" : "");
    const hid = `${modalId}-sec-${index}`;
    sec.setAttribute("aria-labelledby", hid);

    const list = document.createElement("ul");
    list.className = "cm-list";
    let allPairs = true;

    group.items.forEach((li) => {
      const anchors = li.querySelectorAll("a");
      let node;
      if (li.querySelector("details")) { node = complexItem(li); allPairs = false; }
      else if (anchors.length === 0) { node = factRow(li); }
      else { allPairs = false; node = isFeature ? featureTile(li) : linkRow(li); }
      list.appendChild(node);
    });
    if (allPairs) list.classList.add("cm-list-pairs");
    if (isFeature) list.classList.add("cm-list-feature");

    sec.innerHTML = `<h3 class="cm-section-title" id="${hid}">
        <i class="bx ${sectionIcon(group.title)}" aria-hidden="true"></i>${esc(group.title)}</h3>`;
    sec.appendChild(list);
    return sec;
  }

  function enhanceModal(carrier) {
    const modal = document.getElementById(carrier.modalId);
    const body = modal && modal.querySelector(".modal-body");
    if (!body || body.dataset.cmEnhanced) return;
    body.dataset.cmEnhanced = "true";
    body.classList.add("cm-body");

    const ul = body.querySelector("ul.content-list");
    if (ul) {
      const wrap = document.createElement("div");
      wrap.className = "cm-sections";
      groupList(ul).forEach((g, i) => wrap.appendChild(buildSection(g, i, carrier.modalId)));
      ul.replaceWith(wrap);
    }
    // skip the header's portal button when the carrier's own list already links to the same site
    let skipPortal = false;
    try {
      const host = new URL(carrier.contact.memberPortal).hostname;
      skipPortal = Array.from(body.querySelectorAll("a.cm-anchor")).some((a) => {
        try { return /portal|log ?in/i.test(a.textContent) && new URL(a.href).hostname === host; }
        catch (e) { return false; }
      });
    } catch (e) { /* no memberPortal for this carrier */ }
    body.insertBefore(buildFacts(carrier, skipPortal), body.firstChild);
  }

  carriersData.forEach(enhanceModal);
});
