(() => {
  const body = document.body;
  const menu = document.querySelector(".menu");
  const nav = document.querySelector(".nav");
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      body.classList.toggle("menu-open", open);
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav) {
      nav.classList.remove("open");
      menu?.setAttribute("aria-expanded", "false");
      body.classList.remove("menu-open");
    }
  });
  document.querySelectorAll(".faq button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest("article");
      const open = item?.classList.toggle("open") || false;
      button.setAttribute("aria-expanded", String(open));
    });
  });
  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const submit = form.querySelector("button[type=submit]");
      if (submit) {
        submit.disabled = true;
        submit.textContent = document.documentElement.lang.startsWith("nl") ? "Versturen…" : "Sending…";
      }
      window.setTimeout(() => {
        form.innerHTML = `<div class="success full" role="status"><strong>${document.documentElement.lang.startsWith("nl") ? "Aanvraag ontvangen." : "Request received."}</strong><p>${document.documentElement.lang.startsWith("nl") ? "Bedankt! We nemen contact met je op om de volgende stap te bevestigen. Er is niet automatisch geboekt." : "Thanks! We will contact you to confirm the next step. Nothing has been booked automatically."}</p></div>`;
      }, 450);
    });
  });
  const cookie = document.querySelector(".cookie");
  const cookieKey = `${body.dataset.brand}-cookies`;
  if (localStorage.getItem(cookieKey)) cookie?.classList.add("hidden");
  document.querySelectorAll("[data-cookie-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      localStorage.setItem(cookieKey, button.dataset.cookieChoice || "necessary");
      cookie?.classList.add("hidden");
    });
  });
  document.querySelectorAll("[data-open-cookies]").forEach((button) => {
    button.addEventListener("click", () => cookie?.classList.remove("hidden"));
  });
  document.querySelector(".back")?.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));
  const focus = document.querySelector("#focus");
  const flexible = document.querySelector("#flexible");
  const result = document.querySelector("#plan-result");
  const updatePlan = () => {
    if (!result || !focus || !flexible) return;
    const plans = JSON.parse(result.getAttribute("data-plans") || "[]");
    const pick = flexible.checked ? plans[2] : focus.value === "classes" ? plans[1] : plans[0];
    result.querySelector("h3").textContent = pick.name;
    result.querySelector("strong").textContent = pick.price;
  };
  focus?.addEventListener("change", updatePlan);
  flexible?.addEventListener("change", updatePlan);
  document.querySelectorAll(".chips button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".chips button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".class-item").forEach((item) => {
        item.hidden = filter !== "all" && item.getAttribute("data-type") !== filter;
      });
    });
  });
})();
