(() => {
  const params = new URLSearchParams(window.location.search);
  const targetParam = params.get("target");
  const targetIndex = targetParam === null ? NaN : Number(targetParam);
  const building = window.CAMPUS_AR_DATA.find((item) => item.targetIndex === targetIndex);
  const modelPath = window.CAMPUS_MODEL_3D[targetIndex];
  const title = document.getElementById("building-title");
  const stage = document.getElementById("viewer-stage");
  const modelEl = document.getElementById("building-model");
  const pivotEl = document.getElementById("model-pivot");
  const cameraEl = document.getElementById("viewer-camera");
  const loadingEl = document.getElementById("model-loading");
  const errorEl = document.getElementById("model-error");
  const controlsEl = document.getElementById("viewer-controls");

  if (building) {
    title.textContent = building.nama;
    document.title = `${building.nama} — Model 3D UNPER ExploreAR`;
  }

  function showError(message) {
    loadingEl.hidden = true;
    controlsEl.hidden = true;
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  if (!Number.isInteger(targetIndex) || !building || !modelPath) {
    showError("Model 3D untuk lokasi ini tidak tersedia.");
    return;
  }

  if (!window.AFRAME) {
    showError("Pemuat model 3D gagal dimuat. Periksa koneksi, lalu muat ulang halaman.");
    return;
  }

  let yaw = 0;
  let pitch = 0;
  let zoom = 1;
  let fitDistance = 4;
  let modelRadius = 1;
  let isLoaded = false;
  let activePointer = null;
  let previousPointer = null;

  function updateCamera() {
    if (!isLoaded) return;
    const rect = stage.getBoundingClientRect();
    const aspect = rect.width / Math.max(rect.height, 1);
    const verticalFov = 45 * Math.PI / 180;
    const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * aspect);
    const limitingFov = Math.min(verticalFov, horizontalFov);
    fitDistance = Math.max(2.5, modelRadius / Math.sin(limitingFov / 2) * 1.15);
    cameraEl.setAttribute("position", `0 0 ${fitDistance / zoom}`);
  }

  function updateRotation() {
    const radians = Math.PI / 180;
    pivotEl.object3D.rotation.set(pitch * radians, yaw * radians, 0);
    pivotEl.object3D.updateMatrix();
  }

  function setZoom(nextZoom) {
    zoom = Math.min(2.6, Math.max(0.65, nextZoom));
    updateCamera();
  }

  function fitModel() {
    const bounds = new AFRAME.THREE.Box3().setFromObject(modelEl.object3D);
    const size = bounds.getSize(new AFRAME.THREE.Vector3());
    const center = bounds.getCenter(new AFRAME.THREE.Vector3());
    const largestDimension = Math.max(size.x, size.y, size.z);

    if (!Number.isFinite(largestDimension) || largestDimension <= 0) {
      showError("Model 3D tidak memiliki ukuran yang dapat ditampilkan.");
      return;
    }

    const scale = 2.2 / largestDimension;
    modelEl.object3D.position.set(-center.x, -center.y, -center.z);
    modelEl.object3D.scale.setScalar(scale);
    modelEl.object3D.updateMatrixWorld(true);
    modelRadius = Math.sqrt(size.x ** 2 + size.y ** 2 + size.z ** 2) * scale / 2;
    isLoaded = true;
    loadingEl.hidden = true;
    errorEl.hidden = true;
    controlsEl.hidden = false;
    updateCamera();
    updateRotation();
  }

  modelEl.addEventListener("model-loaded", fitModel, { once: true });
  modelEl.addEventListener("model-error", () => {
    showError("Model 3D gagal dimuat. Periksa koneksi, lalu coba muat ulang halaman.");
  }, { once: true });
  modelEl.setAttribute("src", modelPath);

  controlsEl.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.rotate) {
      yaw += Number(button.dataset.rotate) * 30;
      updateRotation();
    }
    if (button.dataset.zoom === "in") setZoom(zoom * 1.2);
    if (button.dataset.zoom === "out") setZoom(zoom / 1.2);
  });

  stage.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".viewer-controls") || event.button > 0) return;
    activePointer = event.pointerId;
    previousPointer = { x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointermove", (event) => {
    if (event.pointerId !== activePointer || !previousPointer || !isLoaded) return;
    yaw += (event.clientX - previousPointer.x) * 0.5;
    pitch = Math.max(-80, Math.min(80, pitch + (event.clientY - previousPointer.y) * 0.35));
    previousPointer = { x: event.clientX, y: event.clientY };
    updateRotation();
  });
  function endPointer(event) {
    if (event.pointerId !== activePointer) return;
    activePointer = null;
    previousPointer = null;
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
  }
  stage.addEventListener("pointerup", endPointer);
  stage.addEventListener("pointercancel", endPointer);
  stage.addEventListener("wheel", (event) => {
    if (!isLoaded) return;
    event.preventDefault();
    setZoom(zoom * (event.deltaY < 0 ? 1.1 : 1 / 1.1));
  }, { passive: false });
  window.addEventListener("resize", updateCamera);
})();
