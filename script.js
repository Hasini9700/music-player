const songs = [

  {
    title: "believer",
    artist: "Imagine Dragons",
    src: "songs/believer.mp3.mp3"
  },

  {
    title: "shape-of-you",
    artist: "Ed Sheeran",
    src: "songs/shape-of-you.mp3.mp3"
  },

  {
    title: "blinding-lights",
    artist: "The Weeknd",
    src: "songs/blinding-lights.mp3.mp3"
  },

  {
    title: "perfect",
    artist: "Ed Sheeran",
    src: "songs/perfect.mp3.mp3"
  },

  {
    title: "Senorita",
    artist: "Shawn Mendes & Camila Cabello",
    src: "songs/Senorita.mp3.mp3"
  },

  {
    title: "achyutham-keshyavam",
    artist: "Vikram Hazra",
    src: "songs/achyutham-keshyavam.mp3.mp3"
  }

];

const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const title = document.getElementById("title");
const artist = document.getElementById("artist");

const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");

const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const volumeSlider = document.getElementById("volume");

const playlist = document.getElementById("playlist");

let currentSong = 0;
let isPlaying = false;

function loadSong(song){

  title.innerText = song.title;
  artist.innerText = song.artist;

  audio.src = song.src;

  updatePlaylist();
}

loadSong(songs[currentSong]);

function playSong(){

  isPlaying = true;

  audio.play();

  playBtn.innerText = "⏸";
}

function pauseSong(){

  isPlaying = false;

  audio.pause();

  playBtn.innerText = "▶";
}

playBtn.addEventListener("click", () => {

  if(isPlaying){
    pauseSong();
  }
  else{
    playSong();
  }

});

function nextSong(){

  currentSong++;

  if(currentSong > songs.length - 1){
    currentSong = 0;
  }

  loadSong(songs[currentSong]);

  playSong();
}

function prevSong(){

  currentSong--;

  if(currentSong < 0){
    currentSong = songs.length - 1;
  }

  loadSong(songs[currentSong]);

  playSong();
}

nextBtn.addEventListener("click", nextSong);

prevBtn.addEventListener("click", prevSong);

audio.addEventListener("ended", nextSong);

audio.addEventListener("timeupdate", (e) => {

  const { duration, currentTime } = e.srcElement;

  const progressPercent = (currentTime / duration) * 100;

  progress.style.width = `${progressPercent}%`;

  let currentMinutes = Math.floor(currentTime / 60);

  let currentSeconds = Math.floor(currentTime % 60);

  if(currentSeconds < 10){
    currentSeconds = `0${currentSeconds}`;
  }

  currentTimeEl.innerText =
  `${currentMinutes}:${currentSeconds}`;

  let durationMinutes = Math.floor(duration / 60);

  let durationSeconds = Math.floor(duration % 60);

  if(durationSeconds < 10){
    durationSeconds = `0${durationSeconds}`;
  }

  if(durationSeconds){
    durationEl.innerText =
    `${durationMinutes}:${durationSeconds}`;
  }

});

progressContainer.addEventListener("click", (e) => {

  const width = progressContainer.clientWidth;

  const clickX = e.offsetX;

  const duration = audio.duration;

  audio.currentTime =
  (clickX / width) * duration;

});

volumeSlider.addEventListener("input", () => {

  audio.volume = volumeSlider.value;

});

function createPlaylist(){

  playlist.innerHTML = "";

  songs.forEach((song, index) => {

    const songDiv = document.createElement("div");

    songDiv.innerHTML = `
      ${song.title} <br>
      <small>${song.artist}</small>
    `;

    songDiv.addEventListener("click", () => {

      currentSong = index;

      loadSong(songs[currentSong]);

      playSong();

    });

    playlist.appendChild(songDiv);

  });

}

function updatePlaylist(){

  const allSongs = playlist.querySelectorAll("div");

  allSongs.forEach((item, index) => {

    item.classList.remove("active");

    if(index === currentSong){
      item.classList.add("active");
    }

  });

}

createPlaylist();