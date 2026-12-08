(() => {
  const places = [
    {
      id: "gerbang",
      name: "Gerbang Utama",
      category: "Akses Kampus",
      area: "Area timur kampus",
      description:
        "Gerbang utama Universitas Perjuangan Tasikmalaya menjadi akses masuk dan penanda awal kawasan kampus. Pos satuan pengamanan di area ini mendukung pengawasan serta ketertiban akses.",
      facilities: ["Pos satpam"],
      arTarget: 0,
      x: 50.8,
      y: 84.5,
      color: "#365d74",
      size: 34,
    },
    {
      id: "solihin",
      name: "Gedung Solihin",
      category: "Gedung",
      area: "Area timur laut kampus",
      description:
        "Pusat administrasi Universitas Perjuangan Tasikmalaya yang memiliki tiga lantai dan terhubung dengan kantor yayasan. Gedung ini menunjang layanan akademik, koordinasi, administrasi, dan perkuliahan.",
      facilities: [
        "Lantai 1: lobi, rektorat, ruang wakil rektor 1 dan 2, ruang dosen FT/FIK/FP, dekanat FIK, BAUMK, lembaga sertifikasi dan profesi, ruang FT, mushola pria, toilet pria dan wanita",
        "Lantai 2: UPT TIK, dekanat PGSD/FP/FEB, BAAK, ruang dosen PGSD/FEB, UPT LBK, LPPM, LPPPM, mushola wanita, toilet pria dan wanita",
        "Lantai 3: studio podcast, UPT Humas dan Kerja Sama, ruang kelas GS3A–GS3D dan AKP1–AKP2, ruang dosen Hukum, Bisnis Digital, dan Perhotelan",
      ],
      arTarget: 1,
      x: 64.3,
      y: 64.7,
      color: "#986e58",
      size: 42,
    },
    {
      id: "mashudi",
      name: "Gedung Mashudi",
      category: "Gedung",
      area: "Area selatan kampus",
      description:
        "Gedung utama untuk kegiatan belajar mengajar dengan empat lantai. Ruang kelas tersedia di setiap lantai; lantai dua juga memiliki laboratorium Manajemen dan Akuntansi serta Auditorium Mashudi.",
      facilities: [
        "Lantai 1: lobi, ruang kelas GM1A–GM1J, mushola pria dan wanita, toilet pria dan wanita",
        "Lantai 2: ruang kelas GM2A–GM2G, Laboratorium Manajemen, Laboratorium Akuntansi, Auditorium Mashudi, toilet pria dan wanita",
        "Lantai 3: ruang kelas GM3A–GM3L, toilet pria dan wanita",
        "Lantai 4: ruang kelas GM4A–GM4H, toilet pria dan wanita",
      ],
      arTarget: 2,
      x: 28.1,
      y: 35.6,
      color: "#986e58",
      size: 38,
    },
    {
      id: "ormawa",
      name: "Gedung Ormawa",
      category: "Fasilitas",
      area: "Area barat laut kampus",
      description:
        "Tempat kegiatan dan koordinasi organisasi kemahasiswaan, mendukung pengembangan kepemimpinan, minat, bakat, kerja sama, dan partisipasi mahasiswa.",
      facilities: [
        "Ruang Ormawa",
        "Sekretariat BEM Universitas",
        "Sekretariat organisasi FKIP, TI, FIK, FEB, dan FP",
        "Sekretariat UKM KSR, Kopma, dan KSPM",
      ],
      arTarget: 3,
      x: 63.0,
      y: 48.1,
      color: "#52745f",
      size: 36,
    },
    {
      id: "parkir",
      name: "Parkiran Motor",
      category: "Fasilitas",
      area: "Area barat kampus",
      description:
        "Area parkir khusus kendaraan roda dua untuk mahasiswa, dosen, tenaga kependidikan, dan pengunjung. Gunakan area parkir yang ditentukan agar akses jalan dan kegiatan kampus tetap tertib.",
      facilities: ["Khusus parkir kendaraan roda dua"],
      arTarget: 4,
      x: 54.7,
      y: 34.2,
      color: "#8a7652",
      size: 34,
    },
    {
      id: "parkir-mobil",
      name: "Parkir Mobil",
      category: "Fasilitas",
      area: "Area timur kampus",
      description:
        "Area parkir kendaraan roda empat di lingkungan Universitas Perjuangan Tasikmalaya.",
      photo: "parkir-mobil.png",
      mapPoints: [{ x: 46.7, y: 74.6 }],
      color: "#747f83",
      size: 20,
    },
    {
      id: "restoran-pakuan",
      name: "Restoran Pakuan",
      category: "Fasilitas",
      area: "Area utara kampus",
      description:
        "Fasilitas praktik perhotelan untuk pembelajaran layanan makanan dan minuman, pengolahan makanan, dan operasional restoran.",
      facilities: [
        "Simulasi restoran",
        "Dapur dan area pastry",
        "Gudang peralatan",
        "Ruang dosen",
        "Bar",
      ],
      arTarget: 5,
      x: 74.9,
      y: 58.9,
      color: "#52745f",
      size: 24,
    },
    {
      id: "wisma-akpar",
      name: "Wisma Akpar",
      category: "Fasilitas",
      area: "Area barat laut kampus",
      description:
        "Fasilitas praktik yang mendukung pembelajaran mahasiswa bidang perhotelan, termasuk latihan layanan kamar, penerimaan tamu, dan operasional hotel.",
      facilities: ["3 kamar hotel", "Lobi", "Koridor", "Pantry", "Ruang resepsionis"],
      arTarget: 6,
      x: 76.6,
      y: 45.5,
      color: "#52745f",
      size: 28,
    },
    {
      id: "mushola-kebun-jati",
      name: "Mushola Kebun Jati",
      category: "Fasilitas",
      area: "Area barat laut kampus",
      description:
        "Fasilitas ibadah di area kampus untuk sivitas akademika dan pengunjung.",
      facilities: ["Mushola pria dan wanita", "Tempat wudu pria dan wanita", "Sekretariat UKM Ukmi Madani"],
      arTarget: 7,
      x: 76.8,
      y: 39.4,
      color: "#52745f",
      size: 25,
    },
    {
      id: "toilet-kebun-jati",
      name: "Toilet Kebun Jati",
      category: "Fasilitas",
      area: "Area barat laut kampus",
      description:
        "Fasilitas sanitasi umum bagi mahasiswa, dosen, tenaga kependidikan, dan pengunjung kampus.",
      facilities: ["Toilet umum pria dan wanita"],
      arTarget: 8,
      x: 78.3,
      y: 36.6,
      color: "#52745f",
      size: 22,
    },
    {
      id: "saung-upper",
      name: "Saung UNPER",
      category: "Fasilitas",
      area: "Area barat kampus",
      description:
        "Ruang terbuka untuk berkumpul, berdiskusi, atau mengerjakan tugas secara informal serta beristirahat di sela kegiatan akademik.",
      arTarget: 9,
      x: 67.4,
      y: 38.9,
      color: "#52745f",
      size: 18,
    },
    {
      id: "gazebo",
      name: "Gazebo",
      category: "Fasilitas",
      area: "Titik tengah kampus (Gazebo)",
      description:
        "Ruang terbuka untuk beristirahat, berkumpul, atau melakukan diskusi ringan di lingkungan kampus.",
      arTarget: 10,
      x: 57.2,
      y: 53.8,
      color: "#52745f",
      size: 20,
    },
    {
      id: "kantin",
      name: "Kantin",
      category: "Fasilitas",
      area: "Area barat kampus",
      description:
        "Area makanan dan minuman bagi mahasiswa, dosen, tenaga kependidikan, serta pengunjung. Kantin juga menjadi tempat beristirahat dan berinteraksi di sela aktivitas kampus.",
      arTarget: 11,
      x: 71.1,
      y: 33.7,
      color: "#52745f",
      size: 17,
    },
    {
      id: "sekre-ukm-depan",
      name: "Sekretariat UKM Depan",
      category: "Fasilitas",
      area: "Area barat laut kampus",
      description:
        "Area sekretariat untuk koordinasi organisasi, perencanaan program kerja, administrasi anggota, dan penyimpanan perlengkapan kegiatan.",
      facilities: [
        "Sekretariat UKM Olahraga",
        "Pers Mahasiswa Suaka",
        "UKM Drumband",
        "UKM UME",
      ],
      arTarget: 12,
      x: 74.7,
      y: 33.5,
      color: "#52745f",
      size: 16,
    },
    {
      id: "sekre-ukm-belakang",
      name: "Sekretariat UKM Belakang",
      category: "Fasilitas",
      area: "Area barat laut kampus",
      description:
        "Area sekretariat yang mendukung koordinasi anggota, kegiatan, administrasi organisasi, serta pengembangan minat dan bakat mahasiswa.",
      facilities: [
        "UKM Parahita",
        "UKM Menwa",
        "UKM Pramuka",
        "Sekretariat UKM lainnya",
      ],
      arTarget: 13,
      x: 77.6,
      y: 33.5,
      color: "#52745f",
      size: 16,
    },
    {
      id: "lab-senbud",
      name: "Laboratorium Seni Budaya",
      category: "Akademik",
      area: "Area tenggara kampus",
      description:
        "Fasilitas untuk pembelajaran dan praktik seni budaya serta kegiatan pengembangan kreativitas. Area ini juga berkaitan dengan laboratorium pertanian.",
      facilities: [
        "Laboratorium Pertanian",
        "UPT Seni Budaya",
        "Laboratorium Seni Budaya",
      ],
      arTarget: 14,
      x: 50.5,
      y: 61.3,
      color: "#557391",
      size: 17,
    },
    {
      id: "lab-teknik-sipil",
      name: "Laboratorium Teknik Sipil",
      category: "Akademik",
      area: "Area selatan kampus",
      description:
        "Fasilitas praktik teknik sipil, pembelajaran berbantuan komputer, dan pengembangan kemampuan bahasa.",
      facilities: [
        "Laboratorium Teknik Sipil 1 dan 2",
        "Laboratorium Komputer 1",
        "Laboratorium Bahasa",
      ],
      arTarget: 15,
      x: 43.6,
      y: 55.4,
      color: "#557391",
      size: 18,
    },
    {
      id: "perpustakaan",
      name: "Perpustakaan",
      category: "Akademik",
      area: "Area selatan kampus",
      description:
        "Fasilitas akademik untuk membaca, belajar, serta mencari bahan informasi dan referensi untuk perkuliahan maupun tugas.",
      facilities: [
        "Ruang SPI",
        "Perpustakaan",
        "Toilet pria dan wanita",
      ],
      arTarget: 16,
      x: 32.1,
      y: 57.5,
      color: "#557391",
      size: 15,
    },
    {
      id: "lab-komputer",
      name: "Laboratorium Komputer",
      category: "Akademik",
      area: "Area selatan kampus",
      description:
        "Fasilitas pembelajaran berbasis komputer dan latihan keterampilan mengajar.",
      facilities: [
        "Laboratorium Komputer 2 dan 3",
        "Laboratorium Microteaching",
      ],
      arTarget: 17,
      x: 44.8,
      y: 49.3,
      color: "#557391",
      size: 16,
    },
    {
      id: "lab-farmasi",
      name: "Laboratorium Farmasi",
      category: "Akademik",
      area: "Area barat kampus",
      description:
        "Fasilitas praktikum dan pembelajaran bidang farmasi di lingkungan Fakultas Ilmu Kesehatan.",
      facilities: [
        "Laboratorium Kimia",
        "Laboratorium Farmasetika",
        "Laboratorium Biologi",
        "Ruang pelayanan bahan kimia",
        "Ruang asisten dosen",
      ],
      arTarget: 18,
      x: 75.5,
      y: 27.5,
      color: "#557391",
      size: 16,
    },
    {
      id: "ruang-kuliah-belakang",
      name: "Ruang Kuliah Belakang",
      category: "Akademik",
      area: "Area barat laut kampus",
      description:
        "Area pembelajaran dan aktivitas akademik dengan sejumlah ruang kuliah serta laboratorium.",
      facilities: [
        "Ruang instrumen",
        "Laboratorium Teknologi Formulasi Sediaan Farmasi",
        "Laboratorium Farmakologi",
        "Laboratorium IPA Dasar PGSD",
        "Ruang 1–10",
      ],
      arTarget: 19,
      x: 87.9,
      y: 25.8,
      color: "#557391",
      size: 16,
    },
    {
      id: "landmark-faperta",
      name: "Menara Pengawas Inkubator / Landmark Faperta",
      category: "Pertanian",
      area: "Area barat daya kampus",
      description:
        "Penanda visual kawasan Fakultas Pertanian dan Peternakan yang juga digunakan untuk mendukung pengawasan lahan pertanian dan peternakan.",
      arTarget: 20,
      x: 17.8,
      y: 14.0,
      color: "#77885f",
      size: 18,
    },
    {
      id: "green-house-1",
      name: "Inkubasi Faperta / Green House 1",
      category: "Pertanian",
      area: "Area barat daya kampus",
      description:
        "Fasilitas inkubasi Fakultas Pertanian untuk mendukung pengembangan, percobaan, dan inovasi di bidang pertanian.",
      arTarget: 21,
      x: 12.5,
      y: 18.0,
      color: "#77885f",
      size: 18,
    },
    {
      id: "green-house-2",
      name: "Inkubasi Faperta / Green House 2",
      category: "Pertanian",
      area: "Area barat daya kampus",
      description:
        "Fasilitas pendukung pengembangan, percobaan, dan inovasi produk pertanian serta kegiatan pembelajaran Fakultas Pertanian.",
      arTarget: 22,
      x: 21.2,
      y: 19.4,
      color: "#77885f",
      size: 18,
    },
    {
      id: "kandang-sapi",
      name: "Kandang Sapi",
      category: "Pertanian",
      area: "Area barat daya kampus",
      description:
        "Fasilitas penunjang pembelajaran dan pengelolaan ternak, termasuk pengenalan pemeliharaan sapi dan kegiatan praktik peternakan.",
      arTarget: 23,
      x: 8.3,
      y: 4.5,
      color: "#77885f",
      size: 17,
    },
    {
      id: "kandang-domba",
      name: "Kandang Domba",
      category: "Pertanian",
      area: "Area barat daya kampus",
      description:
        "Fasilitas peternakan untuk pemeliharaan domba dan pembelajaran pengelolaan serta perawatan ternak.",
      arTarget: 24,
      x: 7.0,
      y: 7.8,
      color: "#77885f",
      size: 17,
    },
    {
      id: "saprodi-ternak",
      name: "Saprodi Ternak",
      category: "Pertanian",
      area: "Area barat daya kampus",
      description:
        "Area penyediaan atau penyimpanan kebutuhan sarana produksi untuk mendukung kegiatan pemeliharaan dan pengelolaan ternak.",
      arTarget: 25,
      x: 8.3,
      y: 10.9,
      color: "#77885f",
      size: 17,
    },
    {
      id: "saprodi-tani",
      name: "Saprodi Tani",
      category: "Pertanian",
      area: "Area barat daya kampus",
      description:
        "Area sarana produksi pertanian untuk menunjang kegiatan budidaya dan praktik Fakultas Pertanian.",
      arTarget: 26,
      x: 27.7,
      y: 13.6,
      color: "#77885f",
      size: 17,
    },
    {
      id: "gudang-faperta",
      name: "Gudang Penyimpanan Faperta",
      category: "Pertanian",
      area: "Area barat daya kampus",
      description:
        "Fasilitas penyimpanan peralatan, perlengkapan, atau bahan untuk mendukung pembelajaran dan operasional Fakultas Pertanian.",
      arTarget: 27,
      x: 30.2,
      y: 10.0,
      color: "#77885f",
      size: 17,
    },
  ];

  const views = {
    home: document.getElementById("home-view"),
    map: document.getElementById("map-view"),
    guide: document.getElementById("guide-view"),
    about: document.getElementById("about-view"),
  };
  const categories = ["Semua", "Gedung", "Fasilitas", "Akademik", "Pertanian", "Akses Kampus"];
  const photoFiles = [
    "01-img-gerbangutama.png",
    "02-img-solihin.png",
    "03-img-mashudi.png",
    "04-img-ormawa.png",
    "05-img-parkiran.png",
    "06-img-resto-pakuan.png",
    "07-img-wisma-akpar.png",
    "08-img-mushola.png",
    "09-img-toilet-umum.png",
    "10-img-saung.png",
    "11-img-gazebo.png",
    "12-img-kantin.png",
    "13-img-sekretariat-depan.png",
    "14-img-sekretariat-belakang.png",
    "15-img-lab-senibudaya.png",
    "16-img-lab-teknik-sipil.png",
    "17-img-perpustakaan.png",
    "18-img-lab-komputer.png",
    "19-img-lab-farmasi.png",
    "20-img-ruang-kelas-belakang.png",
    "21-img-tugu-faperta.png",
    "22-img-greenhouse1.png",
    "23-img-greenhouse2.png",
    "24-img-kandang-sapi.png",
    "25-img-kandang-domba.png",
    "26-img-saprodi-ternak.png",
    "27-img-saprodi-tani.png",
    "28-img-gudang-penyimpanan.png",
  ];
  const categoryColors = {
    "Gedung": "#d8584b",
    "Fasilitas": "#dfa928",
    "Akademik": "#527eac",
    "Pertanian": "#42835a",
    "Akses Kampus": "#3d7280",
  };
  const dialog = document.getElementById("place-dialog");
  const closeDialogButton = dialog.querySelector(".dialog-close");
  const dialogArLink = dialog.querySelector(".dialog-ar-link");
  const dialogVisual = dialog.querySelector(".dialog-visual");
  const dialogPhoto = dialog.querySelector(".dialog-photo");
  const headerArLink = document.querySelector(".header-ar");
  const bottomArLink = document.querySelector(".bottom-nav .nav-scan");
  const interactiveMap = document.getElementById("interactive-campus-map");
  const mapZoomButtons = interactiveMap.querySelectorAll(".map-zoom-button");
  const mapCompass = document.getElementById("map-compass");
  const mapCompassDial = mapCompass?.querySelector(".map-compass-dial");
  let activeMapCategory = "Semua";
  let returnFocusTo = null;
  let mapStage = null;
  const mapView = { scale: 1, rotation: 0, x: 0, y: 0 };
  const mapPointers = new Map();
  let mapGesture = null;
  const MIN_MAP_ZOOM = 1;
  const MAX_MAP_ZOOM = 4.5;
  const MAP_MARKER_ZOOM_COMPENSATION = 0.65;

  function getPlaceColor(place) {
    return categoryColors[place.category] || place.color;
  }

  function normalize(value) {
    return String(value).trim().toLocaleLowerCase("id").replace(/\s+/g, " ");
  }

  function editDistanceWithin(left, right, limit) {
    if (Math.abs(left.length - right.length) > limit) return false;
    let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
    for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
      const current = [leftIndex];
      let rowMinimum = leftIndex;
      for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
        const cost = left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1;
        current[rightIndex] = Math.min(
          current[rightIndex - 1] + 1,
          previous[rightIndex] + 1,
          previous[rightIndex - 1] + cost
        );
        rowMinimum = Math.min(rowMinimum, current[rightIndex]);
      }
      if (rowMinimum > limit) return false;
      previous = current;
    }
    return previous[right.length] <= limit;
  }

  function matchesSearchToken(token, text, words) {
    if (text.includes(token) || words.some((word) => word.startsWith(token))) return true;
    if (token.length < 4) return false;
    const maxDistance = token.length >= 8 ? 2 : 1;
    return words.some((word) => editDistanceWithin(token, word, maxDistance));
  }

  function getMatches(query, category) {
    const term = normalize(query);
    const queryTokens = term.split(" ").filter(Boolean);
    return places.filter((place) => {
      const text = normalize([
        place.name,
        place.category,
        place.area,
        place.description,
        ...(place.facilities || []),
      ].join(" "));
      const words = text.split(/[^a-z0-9]+/).filter(Boolean);
      const matchesQuery = !term || text.includes(term)
        || queryTokens.every((token) => matchesSearchToken(token, text, words));
      return matchesQuery && (category === "Semua" || place.category === category);
    });
  }

  function setView(viewName, pushHistory) {
    const name = views[viewName] ? viewName : "home";
    Object.entries(views).forEach(([key, section]) => { section.hidden = key !== name; });
    document.querySelectorAll("[data-view]").forEach((control) => {
      const active = control.dataset.view === name;
      control.classList.toggle("active", active);
      if (active) control.setAttribute("aria-current", "page");
      else control.removeAttribute("aria-current");
    });
    if (pushHistory && location.hash !== `#${name}`) history.pushState({ view: name }, "", `#${name}`);
    const arHref = `ar.html?from=quick&return=${encodeURIComponent(name)}`;
    if (headerArLink) headerArLink.href = arHref;
    if (bottomArLink) bottomArLink.href = arHref;
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (name === "map") {
      requestAnimationFrame(() => {
        resizeMapMarkers(interactiveMap);
        applyMapView();
      });
    }
  }

  function addMapArt(map) {
    const stage = document.createElement("div");
    stage.className = "map-stage";
    const image = document.createElement("div");
    image.className = "map-art-image";
    image.setAttribute("role", "img");
    image.setAttribute("aria-label", "Peta ilustrasi kampus UNPER dengan jalan, pepohonan, dan bangunan.");
    stage.appendChild(image);

    places.forEach((place) => {
      const points = place.mapPoints || [place];
      points.forEach((point, index) => {
        const pin = document.createElement("button");
        pin.type = "button";
        const hasTarget = Number.isInteger(place.arTarget);
        pin.className = `map-pin${hasTarget ? " has-ar" : ""}${Number.isInteger(place.arTarget) && place.arTarget < 5 ? " is-popular" : ""}`;
        pin.dataset.place = place.id;
        pin.dataset.category = place.category;
        if (hasTarget) pin.dataset.targetIndex = String(place.arTarget);
        pin.setAttribute("aria-label", `${place.name}, ${place.category}${points.length > 1 ? `, titik ${index + 1}` : ""}${hasTarget ? ", marker AR tersedia" : ""}`);
        pin.title = place.name;
        pin.style.left = `${point.x}%`;
        pin.style.top = `${point.y}%`;
        pin.dataset.markerSize = String(place.size);
        pin.style.setProperty("--pin-color", getPlaceColor(place));
        if (index === 0) {
          const label = document.createElement("span");
          label.className = "map-pin-label";
          const name = document.createElement("strong");
          name.textContent = place.name;
          const category = document.createElement("small");
          category.textContent = `${place.category}${hasTarget ? " · Scan AR" : ""}`;
          label.append(name, category);
          pin.appendChild(label);
          pin.classList.add("has-label");
          if (point.x > 82) pin.classList.add("label-align-left");
          else if (point.x < 16) pin.classList.add("label-align-right");
        }
        stage.appendChild(pin);
      });
    });
    map.appendChild(stage);
    return stage;
  }

  function refreshMapLabels(map) {
    if (!map.clientWidth) return;
    map.querySelectorAll(".map-pin-label").forEach((label) => {
      label.style.setProperty("--label-inverse-scale", map === interactiveMap ? String(1 / mapView.scale) : "1");
    });
  }

  function resizeMapMarkers(map) {
    const scale = map.clientWidth / 768;
    const minSize = map.clientWidth < 500 ? 16 : 17;
    map.querySelectorAll(".map-pin").forEach((pin) => {
      const markerSize = Math.max(minSize, Number(pin.dataset.markerSize) * scale * 0.78);
      const hitboxWidth = Math.max(44, markerSize * 2.6);
      const hitboxHeight = Math.max(38, markerSize * 1.7);
      pin.dataset.basePinSize = String(markerSize);
      pin.dataset.baseHitboxWidth = String(hitboxWidth);
      pin.dataset.baseHitboxHeight = String(hitboxHeight);
      pin.style.setProperty("--pin-size", `${markerSize}px`);
      pin.style.setProperty("--hitbox-width", `${hitboxWidth}px`);
      pin.style.setProperty("--hitbox-height", `${hitboxHeight}px`);
    });
    refreshMapLabels(map);
  }

  function applyMapView() {
    const width = mapStage.clientWidth;
    const height = mapStage.clientHeight;
    const viewportWidth = interactiveMap.clientWidth;
    const viewportHeight = interactiveMap.clientHeight;
    const radians = mapView.rotation * Math.PI / 180;
    const scaledWidth = width * mapView.scale;
    const scaledHeight = height * mapView.scale;
    const maxX = Math.max(0, (Math.abs(Math.cos(radians)) * scaledWidth + Math.abs(Math.sin(radians)) * scaledHeight - viewportWidth) / 2);
    const maxY = Math.max(0, (Math.abs(Math.sin(radians)) * scaledWidth + Math.abs(Math.cos(radians)) * scaledHeight - viewportHeight) / 2);
    mapView.x = Math.min(maxX, Math.max(-maxX, mapView.x));
    mapView.y = Math.min(maxY, Math.max(-maxY, mapView.y));
    mapStage.style.transform = `translate3d(${mapView.x}px, ${mapView.y}px, 0) scale(${mapView.scale}) rotate(${mapView.rotation}deg)`;
    const markerZoomCompensation = 1 / Math.pow(mapView.scale, MAP_MARKER_ZOOM_COMPENSATION);
    const hitboxZoomCompensation = 1 / mapView.scale;
    interactiveMap.querySelectorAll(".map-pin").forEach((pin) => {
      pin.style.setProperty("--pin-size", `${Number(pin.dataset.basePinSize) * markerZoomCompensation}px`);
      pin.style.setProperty("--pin-border-size", `${2 * markerZoomCompensation}px`);
      pin.style.setProperty("--hitbox-width", `${Number(pin.dataset.baseHitboxWidth) * hitboxZoomCompensation}px`);
      pin.style.setProperty("--hitbox-height", `${Number(pin.dataset.baseHitboxHeight) * hitboxZoomCompensation}px`);
    });
    if (mapCompassDial) mapCompassDial.style.transform = `rotate(${-mapView.rotation}deg)`;
    refreshMapLabels(interactiveMap);
    mapZoomButtons.forEach((button) => {
      button.disabled = button.dataset.zoom === "in"
        ? mapView.scale >= MAX_MAP_ZOOM
        : mapView.scale <= MIN_MAP_ZOOM;
    });
  }

  function focusMapPlace(placeId) {
    const place = places.find((item) => item.id === placeId);
    if (!place || !mapStage.clientWidth || !interactiveMap.clientWidth) return;
    const point = (place.mapPoints || [place])[0];
    if (!point) return;
    mapView.scale = 2.3;
    mapView.rotation = 0;
    mapView.x = (interactiveMap.clientWidth / 2) - (mapStage.clientWidth * point.x / 100 - mapStage.clientWidth / 2) * mapView.scale;
    mapView.y = (interactiveMap.clientHeight / 2) - (mapStage.clientHeight * point.y / 100 - mapStage.clientHeight / 2) * mapView.scale;
    applyMapView();
    setPlaceHighlight(placeId, true);
    window.setTimeout(() => setPlaceHighlight(placeId, false), 1800);
    return Array.from(interactiveMap.querySelectorAll(".map-pin")).find((pin) => pin.dataset.place === placeId);
  }

  function setPlaceHighlight(placeId, highlighted) {
    document.querySelectorAll(".map-pin, .popular-item, .place-card-main").forEach((element) => {
      if (element.dataset.place === placeId) element.classList.toggle("is-highlighted", highlighted);
    });
  }

  function transformAroundPoint(baseView, scale, rotation, startPoint, currentPoint) {
    const rect = interactiveMap.getBoundingClientRect();
    const nextScale = Math.min(MAX_MAP_ZOOM, Math.max(MIN_MAP_ZOOM, scale));
    const startX = startPoint.x - rect.left - rect.width / 2 - baseView.x;
    const startY = startPoint.y - rect.top - rect.height / 2 - baseView.y;
    const baseRadians = -baseView.rotation * Math.PI / 180;
    const localX = (startX * Math.cos(baseRadians) - startY * Math.sin(baseRadians)) / baseView.scale;
    const localY = (startX * Math.sin(baseRadians) + startY * Math.cos(baseRadians)) / baseView.scale;
    const nextRadians = rotation * Math.PI / 180;
    const projectedX = nextScale * (localX * Math.cos(nextRadians) - localY * Math.sin(nextRadians));
    const projectedY = nextScale * (localX * Math.sin(nextRadians) + localY * Math.cos(nextRadians));
    mapView.scale = nextScale;
    mapView.rotation = rotation;
    mapView.x = currentPoint.x - rect.left - rect.width / 2 - projectedX;
    mapView.y = currentPoint.y - rect.top - rect.height / 2 - projectedY;
    applyMapView();
  }

  function zoomMap(direction) {
    const rect = interactiveMap.getBoundingClientRect();
    const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const factor = direction === "in" ? 1.25 : 1 / 1.25;
    transformAroundPoint({ ...mapView }, mapView.scale * factor, mapView.rotation, center, center);
  }

  function currentPointerPair() {
    return Array.from(mapPointers.values()).slice(0, 2);
  }

  function captureMapGesture() {
    const points = currentPointerPair();
    if (points.length === 0) {
      mapGesture = null;
      return;
    }
    const view = { ...mapView };
    if (points.length === 1) {
      mapGesture = { type: "pan", view, start: points[0] };
      return;
    }
    const [first, second] = points;
    mapGesture = {
      type: "transform",
      view,
      midpoint: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
      distance: Math.hypot(second.x - first.x, second.y - first.y),
      angle: Math.atan2(second.y - first.y, second.x - first.x),
    };
  }

  function setupMapInteractions() {
    mapZoomButtons.forEach((button) => {
      button.addEventListener("click", () => zoomMap(button.dataset.zoom));
    });

    if (mapCompass) {
      mapCompass.addEventListener("click", () => {
        mapView.rotation = 0;
        applyMapView();
      });
    }

    interactiveMap.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".map-pin, .map-zoom-controls, .map-compass")) return;
      mapPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      interactiveMap.setPointerCapture(event.pointerId);
      captureMapGesture();
    });

    interactiveMap.addEventListener("pointermove", (event) => {
      if (!mapPointers.has(event.pointerId)) return;
      mapPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      const points = currentPointerPair();
      if (points.length === 1 && mapGesture && mapGesture.type === "pan") {
        mapView.x = mapGesture.view.x + points[0].x - mapGesture.start.x;
        mapView.y = mapGesture.view.y + points[0].y - mapGesture.start.y;
        applyMapView();
      } else if (points.length === 2 && mapGesture && mapGesture.type === "transform") {
        const [first, second] = points;
        const midpoint = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
        const distance = Math.hypot(second.x - first.x, second.y - first.y);
        const angle = Math.atan2(second.y - first.y, second.x - first.x);
        let rotationDelta = (angle - mapGesture.angle) * 180 / Math.PI;
        if (rotationDelta > 180) rotationDelta -= 360;
        if (rotationDelta < -180) rotationDelta += 360;
        transformAroundPoint(
          mapGesture.view,
          mapGesture.view.scale * distance / Math.max(1, mapGesture.distance),
          mapGesture.view.rotation + rotationDelta,
          mapGesture.midpoint,
          midpoint
        );
      }
    });

    const endGesture = (event) => {
      mapPointers.delete(event.pointerId);
      if (interactiveMap.hasPointerCapture(event.pointerId)) interactiveMap.releasePointerCapture(event.pointerId);
      captureMapGesture();
    };
    interactiveMap.addEventListener("pointerup", endGesture);
    interactiveMap.addEventListener("pointercancel", endGesture);

    window.addEventListener("resize", () => {
      document.querySelectorAll(".campus-map").forEach(resizeMapMarkers);
      applyMapView();
    });
  }

  function makeFilterChips(container, selected, onChange) {
    container.replaceChildren();
    categories.forEach((category) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `filter-chip${category === selected ? " active" : ""}`;
      chip.textContent = category;
      chip.setAttribute("aria-pressed", String(category === selected));
      chip.addEventListener("click", () => onChange(category));
      container.appendChild(chip);
    });
  }

  function setMapCategory(category) {
    activeMapCategory = category;
    makeFilterChips(document.getElementById("map-filters"), activeMapCategory, setMapCategory);
    renderMap();
  }

  function makePlaceCard(place) {
    const card = document.createElement("article");
    card.className = "place-card";

    const main = document.createElement("button");
    main.type = "button";
    main.className = "place-card-main";
    main.dataset.place = place.id;
    const symbol = document.createElement("span");
    symbol.className = "place-symbol";
    symbol.setAttribute("aria-hidden", "true");
    symbol.style.setProperty("--pin-color", getPlaceColor(place));
    const copy = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = place.name;
    const subtitle = document.createElement("small");
    subtitle.textContent = `${place.category} · ${place.area}`;
    copy.append(title, subtitle);
    if (Number.isInteger(place.arTarget)) {
      const arTag = document.createElement("span");
      arTag.className = "ar-chip";
      arTag.textContent = "Marker AR tersedia";
      copy.appendChild(arTag);
    }
    main.append(symbol, copy);

    card.append(main);
    return card;
  }

  function renderFeaturedBuildings() {
    const grid = document.getElementById("home-building-grid");
    const featuredIds = ["solihin", "mashudi", "ormawa", "perpustakaan"];
    const featuredPlaces = featuredIds
      .map((id) => places.find((place) => place.id === id))
      .filter((place) => place && Number.isInteger(place.arTarget) && photoFiles[place.arTarget]);

    grid.replaceChildren(...featuredPlaces.map((place) => {
      const card = document.createElement("article");
      card.className = "home-building-card";

      const image = document.createElement("img");
      image.className = "home-building-image";
      image.src = `assets/img-3d/${photoFiles[place.arTarget]}`;
      image.alt = `Model 3D ${place.name}`;
      image.loading = "lazy";
      image.decoding = "async";

      const copy = document.createElement("div");
      copy.className = "home-building-copy";
      const title = document.createElement("h3");
      title.textContent = place.name;
      const description = document.createElement("p");
      description.textContent = place.description;
      const detail = document.createElement("button");
      detail.type = "button";
      detail.className = "home-building-detail";
      detail.dataset.place = place.id;
      detail.append(document.createTextNode("Lihat Detail "));
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";
      detail.appendChild(arrow);
      copy.append(title, description, detail);
      card.append(image, copy);
      return card;
    }));
  }

  function renderMap() {
    const query = document.getElementById("map-search").value;
    const matches = getMatches(query, activeMapCategory);
    const visibleIds = new Set(matches.map((place) => place.id));
    document.querySelectorAll("#interactive-campus-map .map-pin").forEach((pin) => {
      const visible = visibleIds.has(pin.dataset.place);
      pin.classList.toggle("filtered-out", !visible);
      pin.tabIndex = visible ? 0 : -1;
      pin.setAttribute("aria-hidden", String(!visible));
    });
    document.getElementById("map-result-count").textContent = `${matches.length} dari ${places.length} lokasi`;
    const list = document.getElementById("map-place-list");
    list.replaceChildren(...matches.map(makePlaceCard));
    if (matches.length === 0) list.appendChild(makeEmptyState("Bangunan atau fasilitas tidak ditemukan. Coba kata kunci atau kategori lain."));
    refreshMapLabels(interactiveMap);
  }

  function makeEmptyState(message) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = message;
    return empty;
  }

  function openPlace(placeId, trigger) {
    const place = places.find((item) => item.id === placeId);
    if (!place) return;
    returnFocusTo = trigger || document.activeElement;
    dialog.querySelector("#dialog-title").textContent = place.name;
    dialog.querySelector(".dialog-description").textContent = place.description;
    const photo = place.photo || (Number.isInteger(place.arTarget) ? photoFiles[place.arTarget] : null);
    dialogVisual.classList.toggle("has-photo", Boolean(photo));
    dialogPhoto.hidden = !photo;
    dialogPhoto.alt = photo ? `Foto ${place.name}` : "";
    dialogPhoto.src = photo ? `assets/img-3d/${photo}` : "";
    dialog.querySelector(".dialog-icon").hidden = Boolean(photo);
    dialog.querySelector(".dialog-photo-note").textContent = photo ? "" : "Foto gedung belum tersedia";
    const roomsSection = dialog.querySelector(".detail-rooms");
    const roomsList = roomsSection.querySelector("ul");
    roomsList.replaceChildren(...(place.facilities || []).map((facility) => {
      const item = document.createElement("li");
      item.textContent = facility;
      return item;
    }));
    roomsSection.hidden = !place.facilities?.length;
    dialog.querySelector(".fact-text").textContent = `${place.category} · ${place.area}`;
    dialog.querySelector(".dialog-category").textContent = place.category;
    const markerHint = dialog.querySelector(".marker-hint");
    markerHint.className = `marker-hint ${Number.isInteger(place.arTarget) ? "available" : "unavailable"}`;
    markerHint.textContent = Number.isInteger(place.arTarget)
      ? "Marker AR tersedia. Arahkan kamera ke marker lokasi ini untuk melihat model 3D."
      : "Informasi lokasi tersedia. Marker AR untuk lokasi ini belum aktif.";
    dialogArLink.hidden = !Number.isInteger(place.arTarget);
    const returnView = views[location.hash.slice(1)] ? location.hash.slice(1) : "home";
    const arParams = new URLSearchParams({
      from: "info",
      return: returnView,
      place: place.id,
      target: String(place.arTarget),
    });
    dialogArLink.href = `ar.html?${arParams.toString()}`;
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

  function clearSearch(input) {
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
  }

  mapStage = addMapArt(interactiveMap);
  resizeMapMarkers(interactiveMap);
  setupMapInteractions();
  renderFeaturedBuildings();
  renderMap();
  makeFilterChips(document.getElementById("map-filters"), activeMapCategory, setMapCategory);

  document.getElementById("map-search").addEventListener("input", (event) => {
    event.currentTarget.parentElement.querySelector(".clear-search").hidden = !event.currentTarget.value;
    renderMap();
  });
  document.querySelectorAll(".clear-search").forEach((button) => {
    button.addEventListener("click", () => clearSearch(button.parentElement.querySelector("input")));
  });

  document.addEventListener("click", (event) => {
    const viewControl = event.target.closest("[data-view]");
    if (viewControl) {
      event.preventDefault();
      setView(viewControl.dataset.view, true);
      return;
    }
    const placeControl = event.target.closest("[data-place]");
    if (placeControl) {
      const placeId = placeControl.dataset.place;
      if (placeControl.classList.contains("popular-item")) {
        const searchInput = document.getElementById("map-search");
        searchInput.value = "";
        searchInput.parentElement.querySelector(".clear-search").hidden = true;
        activeMapCategory = "Semua";
        makeFilterChips(document.getElementById("map-filters"), activeMapCategory, setMapCategory);
        renderMap();
        setView("map", true);
        requestAnimationFrame(() => {
          const mapPin = focusMapPlace(placeId);
          openPlace(placeId, mapPin || placeControl);
        });
      } else {
        focusMapPlace(placeId);
        openPlace(placeId, placeControl);
      }
    }
  });

  document.addEventListener("pointerover", (event) => {
    const control = event.target.closest("[data-place]");
    if (control && !control.contains(event.relatedTarget)) setPlaceHighlight(control.dataset.place, true);
  });
  document.addEventListener("pointerout", (event) => {
    const control = event.target.closest("[data-place]");
    if (control && !control.contains(event.relatedTarget)) setPlaceHighlight(control.dataset.place, false);
  });
  document.addEventListener("focusin", (event) => {
    const control = event.target.closest("[data-place]");
    if (control) setPlaceHighlight(control.dataset.place, true);
  });
  document.addEventListener("focusout", (event) => {
    const control = event.target.closest("[data-place]");
    if (control) setPlaceHighlight(control.dataset.place, false);
  });

  closeDialogButton.addEventListener("click", closePlace);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closePlace();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePlace();
    if (event.key === "Tab" && !dialog.hidden) {
      const focusable = Array.from(dialog.querySelectorAll("a[href]:not([hidden]), button:not([disabled])"));
      if (!focusable.length) return;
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
  window.addEventListener("popstate", () => setView(location.hash.slice(1) || "home", false));

  document.getElementById("total-place-count").textContent = String(places.length);
  document.getElementById("active-ar-count").textContent = String(places.filter((place) => Number.isInteger(place.arTarget)).length);
  const initialView = location.hash.slice(1) || "home";
  setView(initialView, false);
  const returnPlaceId = new URLSearchParams(location.search).get("place");
  if (returnPlaceId && places.some((place) => place.id === returnPlaceId)) {
    const returnPlace = places.find((place) => place.id === returnPlaceId);
    if (returnPlace && Number.isInteger(returnPlace.arTarget)) {
      openPlace(returnPlace.id);
    }
  }
})();
