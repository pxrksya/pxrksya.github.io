
// Sunghoon Archive - Music Player

const audio = document.getElementById("audio");
const vinyl = document.getElementById("vinyl");

const playButton = document.getElementById("play");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");
const shuffleButton = document.getElementById("shuffle");
const repeatButton = document.getElementById("repeat");

const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const songNote = document.getElementById("song-note");
const songList = document.getElementById("song-list");
const searchInput = document.getElementById("song-search");

// Songs will be added here later.
const songs = [
  {
  title: "drowning",
  artist: "Woodz",
  note: "",
  audio: "../assets/drowning.mp3"
 },
  {
  title: "you,clouds,rain",
  artist: "Heize",
  note: "",
  audio: "../assets/you,clouds,rain.mp3"
 },
  {
    title: "The Nights",
    artist: "Avicii",
    note: "",
    audio: "../assets/the-nights.mp3"
 } 
];

let currentSongIndex = -1;
let isPlaying = false;
let isShuffle = false;
let repeatMode = "off";

let playedHistory = [];

// Create progress bar and time display
const progressArea = document.createElement("div");
progressArea.className = "progress-area";

progressArea.innerHTML = `
  <input
    type="range"
    id="progress"
    min="0"
    max="100"
    value="0"
    aria-label="Song progress"
  >

  <div class="time-display">
    <span id="current-time">0:00</span>
    <span id="duration">0:00</span>
  </div>
`;

document.querySelector(".song-info").appendChild(progressArea);

const progress = document.getElementById("progress");
const currentTimeDisplay = document.getElementById("current-time");
const durationDisplay = document.getElementById("duration");

// Add progress bar styling
const playerStyle = document.createElement("style");

playerStyle.textContent = `
  .progress-area {
    width: 100%;
    max-width: 400px;
    margin: 25px auto 0;
  }

  #progress {
    width: 100%;
    cursor: pointer;
    accent-color: #71889D;
  }

  .time-display {
    display: flex;
    justify-content: space-between;
    font: 12px Arial, sans-serif;
    margin-top: 5px;
  }

  .vinyl.spinning {
    animation: vinyl-spin 3s linear infinite;
  }

  @keyframes vinyl-spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .player-controls button.active {
    background: #71889D;
    color: white;
    border-radius: 50%;
  }

  #song-list .empty-message {
    font-size: 14px;
    line-height: 1.6;
  }
`;

document.head.appendChild(playerStyle);

// Format seconds as minutes and seconds
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Display playlist
function renderPlaylist(filter = "") {
  songList.innerHTML = "";

  const filteredSongs = songs
    .map((song, index) => ({ ...song, originalIndex: index }))
    .filter(song =>
      `${song.title} ${song.artist}`
        .toLowerCase()
        .includes(filter.toLowerCase())
    );

  if (filteredSongs.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = songs.length === 0
      ? "sunghoon's recommendations will be added here 𖹭"
      : "no songs found.";

    songList.appendChild(message);
    return;
  }

  filteredSongs.forEach(song => {
    const button = document.createElement("button");
    button.type = "button";

    button.textContent = `${song.title} — ${song.artist}`;
    button.classList.toggle("selected", song.originalIndex === currentSongIndex);
    button.setAttribute("aria-current", song.originalIndex === currentSongIndex ? "true" : "false");

    button.addEventListener("click", () => {
      loadSong(song.originalIndex);
      playSong();
    });

    songList.appendChild(button);
  });
}

// Load a selected song
function loadSong(index) {
  if (index < 0 || index >= songs.length) return;

  currentSongIndex = index;

  const song = songs[index];

  audio.src = song.audio;
  songTitle.textContent = song.title;
  songArtist.textContent = song.artist;
  songNote.textContent = song.note || "a little song shared by sunghoon 𖹭";

  progress.value = 0;
  currentTimeDisplay.textContent = "0:00";
  durationDisplay.textContent = "0:00";

  renderPlaylist(searchInput.value);
}

// Play
async function playSong() {
  if (currentSongIndex === -1) {
    if (songs.length === 0) return;

    loadSong(0);
  }

  try {
    await audio.play();
    isPlaying = true;
    playButton.textContent = "Ⅱ";
    vinyl.classList.add("spinning");
  } catch (error) {
    isPlaying = false;
    playButton.textContent = "▶";
    vinyl.classList.remove("spinning");
    console.error("Playback error:", error);
  }
}

// Pause
function pauseSong() {
  audio.pause();
  isPlaying = false;

  playButton.textContent = "▶";
  vinyl.classList.remove("spinning");
}

// Play / Pause button
playButton.addEventListener("click", () => {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

// Select next song
function nextSong() {
  if (songs.length === 0) return;

  let nextIndex;

  if (isShuffle && songs.length > 1) {
    const availableSongs = songs
      .map((_, index) => index)
      .filter(index => index !== currentSongIndex);

    nextIndex = availableSongs[
      Math.floor(Math.random() * availableSongs.length)
    ];
  } else {
    nextIndex = currentSongIndex + 1;

    if (nextIndex >= songs.length) {
      if (repeatMode === "all") {
        nextIndex = 0;
      } else {
        pauseSong();
        return;
      }
    }
  }

  if (currentSongIndex !== -1) {
    playedHistory.push(currentSongIndex);
  }

  loadSong(nextIndex);
  playSong();
}

// Select previous song
function previousSong() {
  if (songs.length === 0) return;

  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }

  if (isShuffle && playedHistory.length > 0) {
    const previousIndex = playedHistory.pop();
    loadSong(previousIndex);
    playSong();
    return;
  }

  if (currentSongIndex > 0) {
    loadSong(currentSongIndex - 1);
    playSong();
  } else if (repeatMode === "all") {
    loadSong(songs.length - 1);
    playSong();
  }
}

nextButton.addEventListener("click", nextSong);
previousButton.addEventListener("click", previousSong);

// Shuffle on / off
shuffleButton.addEventListener("click", () => {
  isShuffle = !isShuffle;

  shuffleButton.classList.toggle("active", isShuffle);
  shuffleButton.setAttribute("aria-pressed", String(isShuffle));
});

// Repeat: Off -> Repeat All -> Repeat One -> Off
repeatButton.addEventListener("click", () => {
  const modes = ["off", "all", "one"];
  const currentModeIndex = modes.indexOf(repeatMode);

  repeatMode = modes[(currentModeIndex + 1) % modes.length];

  repeatButton.classList.toggle("active", repeatMode !== "off");
  repeatButton.textContent =
    repeatMode === "one" ? "↻¹" : "↻";

  repeatButton.title =
    repeatMode === "off" ? "Repeat off" :
    repeatMode === "all" ? "Repeat all" :
    "Repeat one";
});

// Update progress bar
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;

  progress.value = (audio.currentTime / audio.duration) * 100;

  currentTimeDisplay.textContent = formatTime(audio.currentTime);
  durationDisplay.textContent = formatTime(audio.duration);
});

audio.addEventListener("loadedmetadata", () => {
  durationDisplay.textContent = formatTime(audio.duration);
});

// Seek through the song
progress.addEventListener("input", () => {
  if (!audio.duration) return;

  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Automatically play the next song
audio.addEventListener("ended", () => {
  if (repeatMode === "one") {
    audio.currentTime = 0;
    playSong();
  } else {
    nextSong();
  }
});

// Search songs
searchInput.addEventListener("input", () => {
  renderPlaylist(searchInput.value);
});

// Initial setup
renderPlaylist();
playButton.textContent = "▶";
vinyl.classList.remove("spinning");
