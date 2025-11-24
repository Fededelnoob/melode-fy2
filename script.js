function showSection(sectionId) {
    document.querySelectorAll('section').forEach(sec => {
        sec.classList.remove('active-section');
    });
    const target = document.getElementById(sectionId);
    if(target) {
        target.classList.add('active-section');
    }
    window.scrollTo(0,0);
}

function openPlayer(artist, title) {
    document.getElementById('player-artist').innerText = artist;
    document.getElementById('player-title').innerText = title;
    showSection('player-view');
}

function openTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active-content');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active-tab');
    });
    document.getElementById(tabId).classList.add('active-content');
    btnElement.classList.add('active-tab');
}

let isPlaying = false;
const audio = document.getElementById('audioPlayer');

function togglePlay() {
    const btn = document.getElementById('playBtn');
    const icon = btn.querySelector('i');
    
    if (isPlaying) {
        audio.pause();
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
    } else {
        audio.play();
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
    }
    isPlaying = !isPlaying;
}

audio.ontimeupdate = function() {
    const bar = document.getElementById('progressBar');
    const percent = (audio.currentTime / audio.duration) * 100;
    bar.style.width = percent + '%';
};

function seek(event) {
    const container = document.querySelector('.progress-container');
    const width = container.clientWidth;
    const clickX = event.offsetX;
    const duration = audio.duration;
    
    audio.currentTime = (clickX / width) * duration;
}

function addMusic() {
    const musicName = prompt("Qual o nome da música?");
    const artistName = prompt("Qual o nome do artista?");

    if (musicName && artistName) {
        const ul = document.getElementById('myPlaylist');
        const li = document.createElement('li');
        li.innerHTML = `<span>${musicName}</span> <span>${artistName}</span>`;
        ul.appendChild(li);
        alert("Música adicionada com sucesso!");
    }
}