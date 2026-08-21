(function () {
  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");

  function currentTheme() {
    return root.dataset.theme || "dark";
  }

  function syncToggle() {
    if (!toggle) return;
    toggle.setAttribute("aria-pressed", String(currentTheme() === "dark"));
  }

  syncToggle();
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "light" ? "dark" : "light";
      root.dataset.theme = next;
      localStorage.setItem("theme", next);
      syncToggle();
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
    return Promise.resolve();
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy");
      if (!text) return;
      var label = button.querySelector("[data-copy-label]");
      var previous = label ? label.textContent : "";
      copyText(text).then(function () {
        button.classList.add("is-copied");
        if (label) label.textContent = "Copiado";
        setTimeout(function () {
          button.classList.remove("is-copied");
          if (label) label.textContent = previous;
        }, 2000);
      });
    });
  });

  var mock = document.getElementById("hero-mockup");
  if (mock) {
    var tabs = mock.querySelectorAll("[data-mock-tab]");
    var cards = mock.querySelectorAll("[data-mock-card]");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var cat = tab.getAttribute("data-mock-tab");
        tabs.forEach(function (item) {
          item.setAttribute("aria-pressed", String(item === tab));
        });
        cards.forEach(function (card) {
          var match = cat === "all" || card.getAttribute("data-category") === cat;
          card.hidden = !match;
        });
      });
    });
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach(function (el) {
    io.observe(el);
  });
})();
