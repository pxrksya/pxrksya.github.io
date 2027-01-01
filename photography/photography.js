// Photo list: [file, width, height]
// New photo in photography/photos: add a line like  ["photos/name.jpg"],
const photos = [
  ["../1508326672663154689_1.jpg", 718, 942],
  ["../1508326672663154689_2.jpg", 720, 953],
  ["../1508326672663154689_3.jpg", 714, 537],
  ["../1508326672663154689_4.jpg", 720, 531],
  ["../1779520894395949448_1.jpg", 1440, 1920],
  ["../1779520894395949448_2.jpg", 1422, 1920],
  ["../2046238956686016631_1.jpg", 2048, 1358],
  ["../2046238956686016631_2.jpg", 2048, 1389],
  ["../2046238956686016631_3.jpg", 2048, 1403],
  ["../2046238956686016631_4.jpg", 1878, 2048],
  ["../2046238971009581293_1.jpg", 1358, 2048],
  ["../2046238971009581293_2.jpg", 2048, 1358],
  ["../2046238971009581293_3.jpg", 2048, 1214],
  ["../2046238971009581293_4.jpg", 2048, 1358],
  ["../2046238988311089304_1.jpg", 2048, 1594],
  ["../2046238988311089304_2.jpg", 2048, 1396],
  ["../2046238988311089304_3.jpg", 2048, 1358],
  ["../2046238988311089304_4.jpg", 2048, 1415],
  ["../2046239006292074938_1.jpg", 2048, 1150],
  ["../2046239006292074938_2.jpg", 2048, 1358],
  ["../2046239006292074938_3.jpg", 2048, 1358],
  ["../2046239006292074938_4.jpg", 2048, 1358],
  ["../2046239018262618151_1.jpg", 2048, 1360],
  ["../2046239032842076289_1.jpg", 2048, 1533],
  ["../2046239032842076289_2.jpg", 2048, 1358],
  ["../2046239032842076289_3.jpg", 2048, 1358],
  ["../2046239032842076289_4.jpg", 2048, 1358],
  ["../2046239059668779435_1.jpg", 1151, 2048],
  ["../2046239059668779435_2.jpg", 2048, 1587],
  ["../2046239059668779435_3.jpg", 1536, 2048],
  ["../2046239059668779435_4.jpg", 2048, 1488],
  ["../2046239070435610797_1.jpg", 1920, 1273],
  ["../2046239070435610797_2.jpg", 1744, 2048],
  ["../2046239084394201100_1.jpg", 1920, 1273],
  ["../2046239084394201100_2.jpg", 1920, 1273],
  ["../2046239084394201100_3.jpg", 1920, 1273],
  ["../2046239084394201100_4.jpg", 2048, 1350],
  ["../2046239099460235406_1.jpg", 1920, 1273],
  ["../2046239099460235406_2.jpg", 1920, 1296],
  ["../2046239099460235406_3.jpg", 1273, 1920],
  ["../2046239099460235406_4.jpg", 2048, 1358],
  ["../2046239110612848951_1.jpg", 1920, 1273],
  ["../2046239110612848951_2.jpg", 1265, 1920],
  ["../2046239131089453316_1.jpg", 2048, 1594],
  ["../2046239131089453316_2.jpg", 1920, 1273],
  ["../2046239131089453316_3.jpg", 1920, 1726],
  ["../2046239131089453316_4.jpg", 1920, 1656],
  ["../2046239146193150443_1.jpg", 1920, 1330],
  ["../2046239146193150443_2.jpg", 1920, 1335],
  ["../2046239146193150443_3.jpg", 1920, 1273],
  ["../2046239146193150443_4.jpg", 1920, 1273],
  ["../2046239160281743525_1.jpg", 1920, 1360],
  ["../2046239160281743525_2.jpg", 1920, 1573],
  ["../2046593171807682618_1.jpg", 2164, 1568],
  ["../2046593171807682618_2.jpg", 1920, 1273],
  ["../2046593171807682618_3.jpg", 1920, 1273],
  ["../2046593171807682618_4.jpg", 1920, 1531],
  ["../2046593187343471032_1.jpg", 1920, 1571],
  ["../2046593187343471032_2.jpg", 1536, 1225],
  ["../2046593187343471032_3.jpg", 1920, 1372],
  ["../2046593187343471032_4.jpg", 1323, 1920],
  ["../2046593202493243507_1.jpg", 1920, 1572],
  ["../2046593202493243507_2.jpg", 1920, 1273],
  ["../2046593202493243507_3.jpg", 2048, 1400],
  ["../2046593202493243507_4.jpg", 1920, 1275],
  ["../2046593217710157897_1.jpg", 1920, 1296],
  ["../2046593234420269527_1.jpg", 2048, 1358],
  ["../2046593234420269527_2.jpg", 2048, 1358],
  ["../2046593234420269527_3.jpg", 1920, 1318],
  ["../2046593234420269527_4.jpg", 2048, 1358],
  ["../2046593252145435046_1.jpg", 1920, 1273],
  ["../2046593252145435046_2.jpg", 2048, 1454],
  ["../2046593252145435046_3.jpg", 2260, 1616],
  ["../2046593252145435046_4.jpg", 2048, 1861],
  ["../2046593265655242888_1.jpg", 1920, 1273],
  ["../2046593265655242888_2.jpg", 1273, 1920],
  ["../2046593265655242888_3.jpg", 1920, 1273],
  ["../5866254976890376277.jpg", 800, 531],
  ["../2138183977471217920_9.jpg", 1920, 1573],
  ["../2138183977471217920_4.jpg", 1920, 1273],
  ["../2138183977471217920_20.jpg", 1536, 2048],
  ["../2138183977471217920_1.jpg", 1664, 2048],
  ["../2138183944504012940_9.jpg", 2048, 1400],
  ["../2138183944504012940_8.jpg", 1538, 2048],
  ["../2138183944504012940_5.jpg", 1252, 2048],
  ["../2138183944504012940_4.jpg", 1536, 2048],
  ["../2138183944504012940_3.jpg", 1170, 1536],
  ["../2138183944504012940_2.jpg", 1163, 1560],
  ["../2138183944504012940_17.jpg", 1516, 2048],
  ["../2138183944504012940_16.jpg", 1536, 2048],
  ["../2138183944504012940_15.jpg", 1536, 2048],
  ["../2138183944504012940_14.jpg", 1536, 2048],
  ["../2138183944504012940_1.jpg", 1170, 1551],
];

const gallery = document.getElementById("gallery");

photos.forEach(([file, width, height], index) => {
  const img = document.createElement("img");
  img.alt = "Sunghoon photo " + (index + 1);
  img.loading = "lazy";
  img.decoding = "async";
  if (width && height) {
    img.width = width;
    img.height = height;
  }
  img.src = file;
  gallery.appendChild(img);
});

// Full photo view
const viewer = document.createElement("dialog");
viewer.className = "viewer";
viewer.innerHTML = '<button type="button" aria-label="Close">×</button><img alt="">';
document.body.appendChild(viewer);

const viewerImage = viewer.querySelector("img");

function openPhoto(img) {
  viewerImage.src = img.src;
  viewerImage.alt = img.alt;
  viewer.showModal();
  document.body.style.overflow = "hidden";
}

gallery.querySelectorAll("img").forEach((img) => {
  img.tabIndex = 0;
  img.addEventListener("click", () => openPhoto(img));
  img.addEventListener("keydown", (event) => {
    if (event.key === "Enter") openPhoto(img);
  });
});

viewer.querySelector("button").addEventListener("click", () => viewer.close());

// Tapping the dark area also closes the photo
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

viewer.addEventListener("close", () => {
  document.body.style.overflow = "";
});

// Horizontal gallery
// You can change these two pictures:
const reelBanner = "5866254976890376333.jpg";
const reelCircle = "5866254976890376324.jpg";

const reel = document.createElement("dialog");
reel.className = "reel";
reel.innerHTML = `
  <div class="reel-top">
    <span>Sunghoon Archive</span>
    <button type="button" class="reel-close" aria-label="Back to gallery">×</button>
  </div>
  <div class="reel-head">
    <img class="reel-banner" src="${reelBanner}" alt="">
    <img class="reel-circle" src="${reelCircle}" alt="">
  </div>
  <div class="reel-row">
    <button type="button" class="reel-arrow prev" aria-label="Previous photo">‹</button>
    <div class="reel-track"></div>
    <button type="button" class="reel-arrow next" aria-label="Next photo">›</button>
  </div>`;
document.body.appendChild(reel);

const track = reel.querySelector(".reel-track");
const galleryImages = [...gallery.querySelectorAll("img")];

galleryImages.forEach((img) => {
  const card = img.cloneNode();
  card.removeAttribute("tabindex");
  card.addEventListener("click", () => openPhoto(card));
  track.appendChild(card);
});

const reelButton = document.createElement("button");
reelButton.type = "button";
reelButton.className = "to-reel";
reelButton.textContent = "horizontal view";
viewer.appendChild(reelButton);

reelButton.addEventListener("click", () => {
  const index = galleryImages.findIndex((img) => img.src === viewerImage.src);
  viewer.close();
  if (!reel.open) reel.showModal();
  track.children[index].scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
});

function moveReel(direction) {
  const step = track.firstElementChild.offsetWidth + 16;
  track.scrollBy({ left: direction * step, behavior: "smooth" });
}

reel.querySelector(".prev").addEventListener("click", () => moveReel(-1));
reel.querySelector(".next").addEventListener("click", () => moveReel(1));
reel.querySelector(".reel-close").addEventListener("click", () => reel.close());

// Arrows, swipe and download in full photo view
function showNeighbour(direction) {
  const index = galleryImages.findIndex((img) => img.src === viewerImage.src);
  const total = galleryImages.length;
  const next = galleryImages[(index + direction + total) % total];
  viewerImage.src = next.src;
  viewerImage.alt = next.alt;
}

[["prev", "‹", -1, "Previous photo"], ["next", "›", 1, "Next photo"]].forEach(([name, symbol, direction, label]) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "viewer-arrow " + name;
  button.textContent = symbol;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", () => showNeighbour(direction));
  viewer.appendChild(button);
});

viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showNeighbour(-1);
  if (event.key === "ArrowRight") showNeighbour(1);
});

let touchStartX = null;
viewer.addEventListener("touchstart", (event) => {
  touchStartX = event.touches.length === 1 ? event.touches[0].clientX : null;
}, { passive: true });
viewer.addEventListener("touchend", (event) => {
  if (touchStartX === null) return;
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 50) showNeighbour(distance < 0 ? 1 : -1);
});

const downloadLink = document.createElement("a");
downloadLink.className = "viewer-download";
downloadLink.textContent = "↓";
downloadLink.title = "Download";
downloadLink.setAttribute("aria-label", "Download photo");
downloadLink.addEventListener("click", () => {
  downloadLink.href = viewerImage.src;
  downloadLink.download = viewerImage.src.split("/").pop();
});
downloadLink.href = "#";
viewer.appendChild(downloadLink);
