async function setDownloadVersion() {
  const response = await fetch("downloads/version.txt", { cache: "no-store" });
  if (!response.ok) return;
  const version = (await response.text()).trim();
  if (!/^\d+\.\d+\.\d+-\d+$/.test(version)) return;
  const button = document.querySelector(".download");
  button.href = "downloads/PlantVision.apk?v=" + version;
  button.download = "PlantVision-v" + version + ".apk";
  document.querySelector(".version").textContent = "Phiên bản " + version;
}

// The initial link remains usable when the version request is unavailable.
setDownloadVersion().catch(() => {});
