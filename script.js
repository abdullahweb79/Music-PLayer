const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("play-pause");
const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");

const songs = [
  { title: "Track 1", artist: "Local audio", src: "song1.m4a" },
  { title: "Track 2", artist: "Local audio", src: "song2.m4a" },
  { title: "Track 3", artist: "Local audio", src: "song3.m4a" }
];

let currentSongIndex = 0;

function loadSong(index) {
  const song = songs[index];
  audio.src = song.src;
  songTitle.textContent = song.title;
  artist.textContent = song.artist;
}

async function playPause() {
  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      console.error("Audio playback could not start:", error);
      playPauseBtn.textContent = "Play";
    }
  } else {
    audio.pause();
  }
}

function updatePlayButton() {
  const playing = !audio.paused;
  playPauseBtn.textContent = playing ? "Ⅱ" : "▶";
  playPauseBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
}

function selectSong(index, shouldPlay = true) {
  currentSongIndex = (index + songs.length) % songs.length;
  loadSong(currentSongIndex);
  if (shouldPlay) {
    audio.play().catch(error => {
      console.error("Audio playback could not start:", error);
      updatePlayButton();
    });
  }
}

function prevSong() {
  selectSong(currentSongIndex - 1);
}

function nextSong() {
  selectSong(currentSongIndex + 1);
}

audio.addEventListener("play", updatePlayButton);
audio.addEventListener("pause", updatePlayButton);
audio.addEventListener("ended", nextSong);

loadSong(currentSongIndex);
updatePlayButton();
