const container = document.querySelector(".container");
const play = document.querySelector("#start");
const title_singer = document.querySelector("#title-singer");
const singer = document.querySelector("#singer");
const img = document.querySelector("#music-image");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");
const duration = document.querySelector(".duration");
const currentTime = document.querySelector(".current-time");
const progressBar = document.querySelector("#progress-bar");
const volume = document.querySelector("#volume");
const volumeBar = document.querySelector("#volume-bar");
const list_ul = document.querySelector("#list-ul");
const btnRepeat = document.querySelector("#btn-repeat");

const player = new MusicPlayer(musicList);
let sesDurumu = "sesli";
let value = 50;

window.addEventListener("load" , () => {
    let music = player.getMusic();
    displayMusic(music);
    DisplayMusicList(player.musicList);
    IsMusicPlayingNow();
});

function displayMusic(music) {
    title_singer.innerText = music.getName();
    singer.innerText = music.singer;
    img.src = "img/"+ music.img;
    audio.src = "mp3/" + music.file;
}

play.addEventListener("click", () => {
    let isPlaying = container.classList.contains("playing"); 

    isPlaying ? PauseMusic() : PlayMusic();
});

function PlayMusic() {
    container.classList.add("playing");
    play.querySelector("i").classList = "fa-solid fa-pause";
    audio.play();
    IsMusicPlayingNow()
}
function PauseMusic() {
    container.classList.remove("playing");
    play.querySelector("i").classList = "fa-solid fa-play";
    audio.pause();
}

prev.addEventListener("click" , () => { Previous(); });

function Previous() {
    player.prev();
    let music = player.getMusic();
    displayMusic(music);
    PlayMusic();
}
next.addEventListener("click" , () => {Next(); });

function Next() {
    player.next();
    let music = player.getMusic();
    displayMusic(music);
    PlayMusic();
}

function CalculateTime(toplamSaniye) {
    const dakika = Math.floor(toplamSaniye / 60);
    const saniye = Math.floor(toplamSaniye % 60);
    const güncellenenSaniye = saniye < 10 ? `0${saniye}` : `${saniye}`;

    return `${dakika}:${güncellenenSaniye}`;
}

audio.addEventListener("loadedmetadata" , () => {
    duration.textContent = CalculateTime(audio.duration);
    progressBar.max = Math.floor(audio.duration);
});

audio.addEventListener("timeupdate" , () => {
    currentTime.textContent = CalculateTime(audio.currentTime);
    progressBar.value = Math.floor(audio.currentTime);
});

progressBar.addEventListener("input", () => {
    currentTime.textContent = progressBar.value;
    audio.currentTime = progressBar.value;
});

volumeBar.addEventListener("input" , (e) => {
    value = e.target.value;

    volumeBar.value = value;
    audio.volume = (value/100);

    if (value == 0)
    {
        audio.muted = true;
        sesDurumu = "sessiz";
        volume.classList = "fa-solid fa-volume-xmark px-1";
    }
    else {
        audio.muted = false;
        sesDurumu = "sesli";
        volume.classList = "fa-solid fa-volume-high px-1";
    }
});

volume.addEventListener("click" , () => {

    if(sesDurumu == "sessiz")
    {
        audio.muted = false;
        sesDurumu = "sesli";
        volume.classList = "fa-solid fa-volume-high px-1";
        volumeBar.value = value;
        audio.volume = value;
    }
    else if (sesDurumu == "sesli")
    {
        volume.classList = "fa-solid fa-volume-xmark px-1";
        audio.muted = true;
        sesDurumu = "sessiz";

        volumeBar.value = 0;
    }
})

function DisplayMusicList(list) {
    for(let i = 0; i < list.length; i++)
    {
        const liTag = `
                    <li li-index='${i}' onclick="SelectedMusic(this)" class="list-group-item d-flex justify-content-between align-items-center">
                        <span>${list[i].getName()}</span>
                        <span id="music-${i}" class="badge bg-primary rounded-pill">${CalculateTime(audio.duration)}</span>
                         <audio class="music-${i}" src="mp3/${list[i].file}"></audio
                    </li>
                   `;

        list_ul.insertAdjacentHTML("beforeend" , liTag);

        const spanAudioDuration = list_ul.querySelector(`#music-${i}`);
        const AudioTag = list_ul.querySelector(`.music-${i}`);

        AudioTag.addEventListener("loadeddata" , () => {
            spanAudioDuration.innerText = CalculateTime(AudioTag.duration);
        })
    }
}


const SelectedMusic = (li) => {
    player.index = parseInt(li.getAttribute("li-index"));
    displayMusic(player.getMusic());
    PlayMusic();
    IsMusicPlayingNow();
}

function IsMusicPlayingNow() {
    for( let li of list_ul.querySelectorAll("li"))
    {
        if(li.classList.contains("playing"))
        {
            li.classList.remove("playing");
        }
        if(li.getAttribute("li-index") == player.index)
        {
            li.classList.add("playing");
        }
    }
}

btnRepeat.addEventListener("click" , () => {
   btnRepeat.classList.toggle("repeat");
})


audio.addEventListener("ended", () => {

    if(btnRepeat.classList.contains("repeat"))
    {
        PlayMusic();
    }
    else if(!(btnRepeat.classList.contains("repeat")))
    {
        Next();
    }
            
})
