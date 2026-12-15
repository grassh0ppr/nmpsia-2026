// LTD & Additional Life premium calculator (premium-calculator.html)
// Field ids/names match the portal calculator (EROnline/PremiumCal/ViewPremiumCal).
// Function names follow the PremiumCal pages: initpage, getplan, getreport,
// setdist, setplan, setdata.

/* =====================================================================
   ENDPOINTS

   getreport  EXISTS today on nmpsiaonline.nmpsia.com (used by the portal page)
     POST form-encoded: dist_id, blf_face, effective (mm/yyyy), salary,
       ltd (0/1), vlf (0-3), dob (mm/dd/yyyy), splf, spdob, dplf (true/false)
     -> { ltd_premium, vlf_premium, splf_premium, dplf_premium,
          total      (life lines only, no LTD),
          total_alf  (all four lines, including LTD) }
     NEEDED for the LTD split: ltd_premium_ee and ltd_premium_er.
     Until both are returned, the LTD and grand total split show a dash.
     The life lines are 100% employee paid, so the page fills those in.

   initpage   NEW - does not exist yet
     POST {} -> { districts: [ { v: "100", t: "ALBUQUERQUE PUBLIC SCHOOLS" } ] }

   getplan    NEW - does not exist yet
     POST { distid, eff (mm/yyyy) }
     -> { ltd: "30D" (empty string if not offered), vlf: true,
          splf: true, dplf: true }

   API_BASE: leave empty if these are reachable on the same domain as this page.
   Calling nmpsiaonline.nmpsia.com directly needs CORS enabled over there.
   ===================================================================== */
const API_BASE = "";
const API = {
  initpage: "/ajax/GetPremiumCalDistricts",
  getplan: "/ajax/GetPremiumCalPlan",
  getreport: "/ajax/GetPremiumCal",
};

// Districts that choose a Basic Life face amount (board members)
const BLF_DISTRICTS = ["405", "406"];

// Sample data for front end testing: add ?mock=1 to the URL
// (add &nosplit=1 to see what today's getreport response would look like).
// Only works on a local machine, so the public can never see made-up premiums.
const QUERY = new URLSearchParams(location.search);
const USE_MOCK =
  ["localhost", "127.0.0.1", ""].includes(location.hostname) &&
  QUERY.get("mock") === "1";

function mockResponse(url, body) {
  if (url === API.initpage) {
    return {
      districts: [
        { v: "100", t: "Sample school district" },
        { v: "309", t: "Sample charter school" },
        { v: "405", t: "Sample board members" },
      ],
    };
  }
  if (url === API.getplan) {
    return { ltd: body.distid === "100" ? "60D" : "30D", vlf: true, splf: true, dplf: true };
  }
  const data = {
    ltd_premium: body.ltd === "1" ? 125.34 : 0,
    vlf_premium: body.vlf === "0" ? 0 : 18.72,
    splf_premium: body.splf === "true" ? 8.3 : 0,
    dplf_premium: body.dplf === "true" ? 4.2 : 0,
  };
  const cents = Object.values(data).reduce((sum, n) => sum + Math.round(n * 100), 0);
  data.total_alf = cents / 100;
  if (QUERY.get("nosplit") !== "1") {
    data.ltd_premium_ee = body.ltd === "1" ? 50.14 : 0;
    data.ltd_premium_er = body.ltd === "1" ? 75.2 : 0;
  }
  return data;
}

// initpage and getplan take JSON; getreport takes form fields, like the portal page
async function post(url, body, signal, asForm) {
  if (USE_MOCK) return mockResponse(url, body);
  const response = await fetch(API_BASE + url, {
    method: "POST",
    headers: asForm ? {} : { "Content-Type": "application/json;charset=utf-8" },
    body: asForm ? new URLSearchParams(body) : JSON.stringify(body),
    signal,
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const form = $("premiumCalcForm");
  const dist = $("dist_id");
  const effective = $("effective");
  const dob = $("dob");
  const salary = $("salary");
  const splf = $("splf");
  const dplf = $("dplf");
  const spdob = $("spdob");
  const status = $("calcStatus");
  const START_MESSAGE = status.textContent;
  // what the selected district offers (updated by getplan)
  let plan = { vlf: true, splf: true, dplf: true };
  let planPending = false;
  let planRequest = 0;
  let controller = null;
  let timer = null;
  let lastRequest = "";

  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const isoToday = `${today.getFullYear()}-${month}-${String(today.getDate()).padStart(2, "0")}`;
  dob.max = spdob.max = isoToday;
  effective.value = `${month}/${today.getFullYear()}`;
  $("mockBanner").hidden = !USE_MOCK;

  // ---------- parsing and validation ----------
  const parseSalary = () => {
    const text = salary.value.replace(/[$,\s]/g, "");
    return /^\d+(\.\d{1,2})?$/.test(text) ? Number(text) : 0;
  };

  const parseEffective = () => {
    const m = effective.value.trim().match(/^(0?[1-9]|1[0-2])\/(\d{4})$/);
    return m ? `${m[1].padStart(2, "0")}/${m[2]}` : "";
  };

  // date inputs give yyyy-mm-dd; the back end expects mm/dd/yyyy
  const usDate = (iso) => (iso ? iso.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$2/$3/$1") : "");

  const dateOk = (input) =>
    input.value !== "" && input.value >= input.min && input.value <= input.max;

  const checks = [
    [dist, () => dist.value !== ""],
    [effective, () => parseEffective() !== ""],
    [dob, () => dateOk(dob)],
    [salary, () => parseSalary() > 0],
    [spdob, () => !splf.checked || dateOk(spdob)],
  ];

  function showValidity(input, ok) {
    input.classList.toggle("is-invalid", !ok);
    if (ok) input.removeAttribute("aria-invalid");
    else input.setAttribute("aria-invalid", "true");
  }

  const checked = (name) => form.querySelector(`input[name="${name}"]:checked`);

  // Spouse and dependent life require Additional Life (same rule as the portal)
  function setRiders() {
    const hasVlf = Number(checked("vlf")?.value || 0) > 0;
    [[splf, plan.splf], [dplf, plan.dplf]].forEach(([box, offered]) => {
      box.disabled = !hasVlf || offered === false;
      if (box.disabled) box.checked = false;
    });
    spdob.disabled = !splf.checked;
    spdob.required = splf.checked;
    $("spdobLabel").classList.toggle("optional", !splf.checked);
    if (!splf.checked) showValidity(spdob, true);
  }

  // Parameters for getreport, named like the portal form
  function getParams() {
    const ltd = checked("ltd");
    const vlf = checked("vlf");
    if (planPending || !checks.every(([, ok]) => ok()) || !ltd || !vlf) return null;
    return {
      dist_id: dist.value,
      blf_face: $("blf_face").value,
      effective: parseEffective(),
      salary: String(parseSalary()),
      ltd: ltd.value,
      vlf: vlf.value,
      dob: usDate(dob.value),
      splf: String(splf.checked),
      spdob: splf.checked ? usDate(spdob.value) : "",
      dplf: String(dplf.checked),
    };
  }

  // ---------- results table (math in cents to avoid rounding drift) ----------
  const money = (cents) =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

  // null means the back end did not send the value
  const toCents = (value) =>
    value === undefined || value === null || value === "" || !Number.isFinite(Number(value))
      ? null
      : Math.round(Number(value) * 100);

  function setRow(name, total, employer, employee, isGrand) {
    const row = document.querySelector(`tr[data-line="${name}"]`);
    const cell = (col, cents, showPct) => {
      const td = row.querySelector(`[data-col="${col}"]`);
      if (cents === null) {
        td.textContent = "—";
        return;
      }
      const value = total ? (cents / total) * 100 : 0;
      const pct = isGrand ? value.toFixed(1) : Math.round(value);
      td.innerHTML = `<span class="amount">${money(cents)}</span>${showPct ? ` <span>(${pct}%)</span>` : ""}`;
    };
    cell("total", total, false);
    cell("employer", employer, true);
    cell("employee", employee, true);
  }

  function clearTable() {
    document.querySelectorAll(".premium-table td").forEach((td) => {
      td.textContent = "—";
    });
  }

  function setdata(data) {
    const ltd = toCents(data?.ltd_premium);
    const vlf = toCents(data?.vlf_premium);
    const sp = toCents(data?.splf_premium);
    const dp = toCents(data?.dplf_premium);
    // Never show a missing or misnamed premium as $0.00
    if ([ltd, vlf, sp, dp].includes(null)) throw new Error("Unexpected getreport response");

    let ee = toCents(data.ltd_premium_ee);
    let er = toCents(data.ltd_premium_er);
    if (ltd === 0) ee = er = 0;
    const hasSplit = ee !== null && er !== null;
    const grand = toCents(data.total_alf) ?? ltd + vlf + sp + dp;

    setRow("ltd", ltd, hasSplit ? er : null, hasSplit ? ee : null);
    setRow("alf", vlf, 0, vlf);
    setRow("spouse", sp, 0, sp);
    setRow("dependent", dp, 0, dp);
    setRow("grand", grand, hasSplit ? er : null, hasSplit ? ee + vlf + sp + dp : null, true);

    status.textContent = hasSplit
      ? `Estimate updated. Total monthly premium ${money(grand)}; you pay ${money(ee + vlf + sp + dp)}.`
      : `Estimate updated. Total monthly premium ${money(grand)}. Ask your employer for your share of the LTD premium.`;
  }

  // ---------- back end calls ----------
  async function getreport() {
    const params = getParams();
    const request = params ? JSON.stringify(params) : "";
    if (request === lastRequest) return;
    lastRequest = request;
    controller?.abort();
    clearTable(); // never leave an estimate on screen that doesn't match the inputs
    if (!params) {
      status.textContent = START_MESSAGE;
      return;
    }
    controller = new AbortController();
    const { signal } = controller;
    status.textContent = "Calculating...";
    try {
      const data = await post(API.getreport, params, signal, true);
      if (!signal.aborted) setdata(data);
    } catch (error) {
      if (signal.aborted) return;
      console.error("Error:", error);
      lastRequest = ""; // allow a retry
      clearTable();
      status.textContent =
        "We couldn't calculate your estimate. Change a field or press Enter to try again.";
    }
  }

  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(getreport, 300);
  };

  function setplan(data) {
    plan = data;
    const offersLtd = data.ltd !== "";
    $("ltd_1").disabled = !offersLtd;
    if (!offersLtd) $("ltd_0").checked = true;
    $("waitingPeriod").value = !offersLtd
      ? "LTD is not offered"
      : data.ltd
        ? `${String(data.ltd).replace(/D$/i, "")}-day waiting period`
        : "Confirm with your employer";
    document.querySelectorAll('input[name="vlf"]').forEach((radio) => {
      radio.disabled = radio.value !== "0" && data.vlf === false;
      if (radio.disabled && radio.checked) form.querySelector('input[name="vlf"][value="0"]').checked = true;
    });
    setRiders();
  }

  // What the district offers for this effective date
  async function getplan() {
    const request = ++planRequest;
    const params = { distid: dist.value, eff: parseEffective() };
    planPending = false;
    if (!params.distid || !params.eff) return;
    planPending = true;
    let data = {};
    try {
      data = await post(API.getplan, params);
    } catch (error) {
      // fall back to showing every option; getreport still does the pricing
      console.error("Error:", error);
    }
    if (request !== planRequest) return; // a newer choice replaced this one
    planPending = false;
    setplan(data || {});
    schedule();
  }

  function setdist(data) {
    const list = data?.districts;
    if (!Array.isArray(list) || !list.length) throw new Error("No districts returned");
    dist.replaceChildren(new Option("Select from our participating entities...", ""));
    list.forEach((item) => dist.add(new Option(item.t, item.v)));
    dist.disabled = false;
  }

  async function initpage() {
    try {
      setdist(await post(API.initpage, {}));
    } catch (error) {
      console.error("Error:", error);
      dist.replaceChildren(new Option("District list unavailable", ""));
      status.textContent =
        "The calculator is unavailable right now. Please try again later.";
    }
  }

  // ---------- events ----------
  form.addEventListener("change", (e) => {
    if (e.target === dist) $("blfRow").hidden = !BLF_DISTRICTS.includes(dist.value);
    if (e.target.name === "vlf" || e.target === splf) setRiders();
    const check = checks.find(([input]) => input === e.target);
    if (check) showValidity(check[0], check[1]());
    if (e.target === dist || e.target === effective) getplan();
    schedule();
  });

  // Clear an old estimate as soon as someone starts editing a typed field
  form.addEventListener("input", (e) => {
    if (!e.target.matches('input[type="text"], input[type="date"]')) return;
    controller?.abort();
    lastRequest = "";
    clearTable();
    status.textContent = START_MESSAGE;
    schedule();
  });

  // Add the slash for people who type 012027
  effective.addEventListener("blur", () => {
    const m = effective.value.trim().match(/^(0[1-9]|1[0-2])(\d{4})$/);
    if (m) {
      effective.value = `${m[1]}/${m[2]}`;
      showValidity(effective, true);
      getplan();
      schedule();
    }
  });

  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("input")) {
      e.preventDefault();
      checks.forEach(([input, ok]) => {
        if (!input.disabled) showValidity(input, ok());
      });
      getreport();
    }
  });

  document.querySelectorAll(".help-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      $(button.getAttribute("aria-controls")).hidden = !open;
    });
  });

  initpage();
});
