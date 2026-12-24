// New vlog: add one line: [date, title, YouTube code, folder color, text color]
// and upload its picture as thumbs/DATE.jpg
const vlogs = [
  ["2026-05-01", "제이크 & 성훈의 삿포로 스키 여행 브이로그", "qg3U-ub1xi8", "#5B7FA6", "#FFFFFF"],
  ["2026-03-06", "성훈의 Milano Cortina 2026 브이로그", "Ltd364p7TIQ", "#394866", "#FFFFFF"],
  ["2025-03-25", "‘현실 남매’ 여동생과 성훈의 하루", "WPRJs-_dE64", "#1F2124", "#FFFFFF"],
  ["2024-04-30", "정원, 성훈, 니키의 농장 브이로그", "3QUVMmH-vZA", "#66844E", "#FFFFFF"],
  ["2024-01-05", "JAPAN-LOG | SUNGHOON & JAKE", "EZRm_D5O25o", "#D9D3DF", "#303B45"],
  ["2023-11-14", "함께라서 더 빛나는 (with Tiffany & Co)", "WahNB1l-M64", "#9B8170", "#FFFFFF"],
  ["2023-09-19", "HAPPY SUNGHOON LOG", "qKYdlllQ3zc", "#B29BDB", "#262238"],
  ["2023-03-09", "희승 제이크 성훈의 스키장 브이로그", "6zt4PZ4Lgfc", "#8E3B46", "#FFFFFF"],
  ["2022-06-10", "뮤직뱅크 MC, 백구 성훈 은행장의 하루", "RBhGDRjb_pU", "#2F7D58", "#FFFFFF"],
  ["2022-04-05", "성훈의 커피 만들어주는 브이로그", "1F1xDm5gl2Q", "#776581", "#FFFFFF"],
  ["2021-08-29", "하고싶은 거 다 하는 성훈로그", "639888JdkeA", "#9DB6C8", "#24313D"],
];

const list = document.getElementById("folders");
const player = document.createElement("dialog");
player.className = "player";
player.innerHTML = `
  <button type="button" aria-label="Close">×</button>
  <div class="screen"></div>
  <p></p>
  <h2></h2>
  <a target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>`;
document.body.appendChild(player);
const screen = player.querySelector(".screen");

// Newest first
vlogs.sort((a, b) => b[0].localeCompare(a[0]));

vlogs.forEach(([date, title, id, color, text], index) => {
  const folder = document.createElement("button");
  folder.type = "button";
  folder.className = "folder";
  folder.style.setProperty("--color", color);
  folder.style.setProperty("--text", text);
  folder.style.setProperty("--shift", (index % 3) * 8 + "%");
  folder.innerHTML = `<span class="tab"><small>${date}</small><span></span></span>
    <span class="body"><img src="thumbs/${date}.jpg" alt="" loading="lazy"></span>`;
  folder.querySelector(".tab span").textContent = title;
  folder.addEventListener("click", () => {
    screen.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1"
      title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    player.querySelector("p").textContent = date;
    player.querySelector("h2").textContent = title;
    player.querySelector("a").href = "https://youtu.be/" + id;
    player.showModal();
  });
  list.appendChild(folder);
});

player.querySelector("button").addEventListener("click", () => player.close());
// Removing the video stops the sound
player.addEventListener("close", () => { screen.innerHTML = ""; });
