(() => {
  const places = [
    {
      id: "gerbang",
      targetIndex: 0,
      name: "Gerbang Utama",
      category: "Akses kampus",
      area: "Pintu masuk kampus",
      description: "Titik akses utama kampus. Mulai perjalanan ExploreAR dari sini untuk mengenali area dan bangunan di sekitar kampus.",
    },
    {
      id: "solihin",
      targetIndex: 1,
      name: "Gedung Solihin",
      category: "Gedung kampus",
      area: "Area Gedung Solihin",
      description: "Jelajahi Gedung Solihin melalui informasi lokasi dan model tiga dimensi yang dapat ditampilkan menggunakan kamera.",
    },
    {
      id: "mashudi",
      targetIndex: 2,
      name: "Gedung Mashudi",
      category: "Gedung kampus",
      area: "Area Gedung Mashudi",
      description: "Kenali Gedung Mashudi lewat peta interaktif, lalu gunakan pemindai AR untuk melihat model gedung dari berbagai sisi.",
    },
    {
      id: "ormawa",
      targetIndex: 3,
      name: "Gedung Ormawa",
      category: "Fasilitas kampus",
      area: "Area Gedung Ormawa",
      description: "Temukan Gedung Ormawa di peta kampus dan buka tampilan augmented reality untuk melihat model tiga dimensinya.",
    },
    {
      id: "parkir",
      targetIndex: 4,
      name: "Parkir Motor",
      category: "Fasilitas kampus",
      area: "Area parkir motor",
      description: "Lihat penanda area parkir motor pada peta ilustratif kampus. Lokasi dan model dapat dikenali melalui marker AR.",
    },
  ];

  const appShell = document.querySelector(".app-shell");
  const viewSections = {
    home: document.getElementById("beranda"),
    map: document.getElementById("peta"),
    guide: document.getElementById("panduan"),
  };
  const searchInput = document.getElementById("place-search");
  const clearSearch = document.getElementById("clear-search");
  const placeList = document.getElementById("place-list");
  const placeCount = document.getElementById("place-count");
  const dialog = document.getElementById("place-dialog");
  const closeDialogButton = dialog.querySelector(".dialog-close");
  let returnFocusTo = null;

  function showView(name) {
    const viewName = name === "places" ? "map" : name;
    if (!viewSections[viewName]) return;

    Object.entries(viewSections).forEach(([key, section]) => {
      section.hidden = key !== viewName;
    });
    appShell.classList.toggle("has-nav", viewName !== "home");

    document.querySelectorAll(".nav-item").forEach((item) => {
      const active = item.dataset.view === (name === "places" ? "places" : viewName);
      item.classList.toggle("active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });

    if (viewName === "map" && name === "places") {
      requestAnimationFrame(() => placeList.scrollIntoView({ behavior: "smooth", block: "start" }));
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderPlaces(query = "") {
    const normalizedQuery = query.trim().toLocaleLowerCase("id");
    const matches = places.filter((place) =>
      `${place.name} ${place.category} ${place.area}`.toLocaleLowerCase("id").includes(normalizedQuery)
    );

    placeList.replaceChildren();
    placeCount.textContent = `${matches.length} lokasi`;

    if (matches.length === 0) {
      const emptyState = document.createElement("p");
      emptyState.className = "empty-state";
      emptyState.textContent = "Lokasi tidak ditemukan. Coba kata kunci lain.";
      placeList.appendChild(emptyState);
    } else {
      matches.forEach((place) => {
        const card = document.createElement("button");
        card.className = "place-card";
        card.type = "button";
        card.dataset.place = place.id;

        const index = document.createElement("span");
        index.className = `place-index${place.id === "ormawa" || place.id === "parkir" ? " green" : ""}`;
        index.textContent = String(place.targetIndex + 1).padStart(2, "0");

        const copy = document.createElement("span");
        copy.className = "place-copy";
        const title = document.createElement("strong");
        title.textContent = place.name;
        const subtitle = document.createElement("small");
        subtitle.textContent = `${place.category} · ${place.area}`;
        copy.append(title, subtitle);

        const arrow = document.createElement("span");
        arrow.className = "place-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "›";
        card.append(index, copy, arrow);
        placeList.appendChild(card);
      });
    }

    document.querySelectorAll(".map-marker").forEach((marker) => {
      const visible = matches.some((place) => place.id === marker.dataset.place);
      marker.classList.toggle("is-filtered", !visible);
      marker.setAttribute("aria-hidden", String(!visible));
      marker.tabIndex = visible ? 0 : -1;
    });
  }

  function openPlace(placeId, trigger) {
    const place = places.find((item) => item.id === placeId);
    if (!place) return;

    returnFocusTo = trigger || document.activeElement;
    dialog.querySelector("#dialog-title").textContent = place.name;
    dialog.querySelector(".dialog-description").textContent = place.description;
    dialog.querySelector(".fact-text").textContent = `${place.category} · ${place.area}`;
    dialog.querySelector(".dialog-number").textContent = String(place.targetIndex + 1);
    dialog.querySelector(".dialog-ar-link").href = "ar.html";
    dialog.hidden = false;
    document.body.classList.add("dialog-open");
    closeDialogButton.focus();
  }

  function closePlace() {
    if (dialog.hidden) return;
    dialog.hidden = true;
    document.body.classList.remove("dialog-open");
    if (returnFocusTo && typeof returnFocusTo.focus === "function") returnFocusTo.focus();
    returnFocusTo = null;
  }

  document.addEventListener("click", (event) => {
    const viewControl = event.target.closest("[data-view]");
    if (viewControl) {
      event.preventDefault();
      showView(viewControl.dataset.view);
      return;
    }

    const placeControl = event.target.closest("[data-place]");
    if (placeControl) {
      openPlace(placeControl.dataset.place, placeControl);
    }
  });

  searchInput.addEventListener("input", () => {
    clearSearch.hidden = searchInput.value.length === 0;
    renderPlaces(searchInput.value);
  });

  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    clearSearch.hidden = true;
    renderPlaces();
    searchInput.focus();
  });

  document.getElementById("reset-map").addEventListener("click", () => {
    searchInput.value = "";
    clearSearch.hidden = true;
    renderPlaces();
    document.getElementById("peta").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  closeDialogButton.addEventListener("click", closePlace);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closePlace();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePlace();
    if (event.key === "Tab" && !dialog.hidden) {
      const focusable = Array.from(dialog.querySelectorAll("a[href], button:not([disabled])"));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  renderPlaces();
  showView("home");
})();
