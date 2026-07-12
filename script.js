(function () {
    "use strict";

    // ---- DOM refs ----
    const landing = document.getElementById('landing');
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const letterCard = document.getElementById('letterCard');
    const letterTextEl = document.getElementById('letterText');
    const modalOverlay = document.getElementById('modalOverlay');
    const songSelect = document.getElementById('songSelect');
    const modalContinueBtn = document.getElementById('modalContinueBtn');
    const readAgainBtn = document.getElementById('readAgainBtn');
    const backBtn = document.getElementById('backBtn');
    const tapHint = document.getElementById('tapHint');
    const nowPlaying = document.getElementById('nowPlaying');
    const songTitleEl = document.getElementById('songTitle');
    const volumeToggle = document.getElementById('volumeToggle');
    const musicVisualizer = document.getElementById('musicVisualizer');
    const letterDate = document.getElementById('letterDate');
    const letterMood = document.getElementById('letterMood');
    const confettiContainer = document.getElementById('confettiContainer');

    // ---- Letter content (DEEP, POETIC, NEUTRAL - no one specifically mentioned) ----
    const letters = {
        'panata': `May mga pangakong hindi mo kailangang sabihin.
May mga salitang nananatili sa hangin,
Hindi binibigkas, ngunit ramdam
Sa bawat paghinga ng gabi.

Ang pag-ibig ay hindi laging may pangalan.
Minsan, ito ay isang bulong
Na hindi mo alam kung saan nanggaling,
Ngunit alam mong totoo.

May mga sandaling nais mong
Manatili na lamang sa ilalim ng buwan,
Nakatingin sa mga bituin,
At nagtatanong kung ang lahat ng ito
Ay may dahilan.

Ang pagsinta ay parang panata—
Isang pangakong hindi mo alam
Kung kailan mo ginawa,
Ngunit alam mong hindi mo ito kayang sirain.

Marahil ang pagmamahal
Ay hindi kailangang ipaliwanag.
Ito ay nararamdaman lamang
Sa gitna ng katahimikan,
Sa pagitan ng mga salitang
Hindi mo na kailangang sabihin.`,

        'coldplay': `May mga awiting hindi mo maintindihan
Ngunit ramdam mo sa bawat himig.
Tulad ng pag-ibig na hindi mo kayang ipaliwanag,
Ngunit alam mong totoo sa bawat tibok ng puso.

Ang musika ay may kapangyarihang
Magdala ng mga alaalang
Hindi mo alam na mayroon ka pala.
Isang himig, isang tono,
At biglang bumalik ang lahat.

May mga gabing tahimik ang lahat,
Ngunit ang puso mo ay puno ng ingay.
Mga salitang hindi mo kayang sabihin,
Mga damdaming hindi mo kayang itago.

Tulad ng isang kanta na
Paulit-ulit mong pinapakinggan,
May mga pag-ibig na
Paulit-ulit mong binabalikan
Hindi dahil gusto mong masaktan,
Kundi dahil may bahagi nito
Na hindi mo kayang pakawalan.

Ang musika ay parang pag-ibig—
Hindi mo kailangang malaman ang lahat ng salita
Upang maramdaman ang kahulugan nito.`,

        'itolamang': `May mga bagay na hindi mo kayang sabihin,
Ngunit alam mong dapat mong sabihin.
Mga salitang naghihintay sa tamang panahon,
Tulad ng pag-ibig na naghihintay sa tamang pagkakataon.

Ang pagitan ng "gusto ko" at "mahal kita"
Ay isang hakbang na
Maaaring magbago ng lahat.
Isang hakbang na puno ng takot,
Ngunit puno rin ng pag-asa.

May mga sandaling nais mong
Sakalin ang oras,
Upang manatili na lamang sa kasalukuyan,
Kung saan ang lahat ay posible,
Kung saan ang pag-ibig ay hindi pa nasasaktan.

Ang pagsasabi ng totoo
Ay hindi palaging madali.
Ngunit ang hindi pagsasabi nito
Ay maaaring maging mas mahirap.

Kaya't narito ang mga salitang
Hindi ko kayang sabihin nang harapan—
Hindi dahil sa natatakot ako,
Kundi dahil nais kong
Maging perpekto ang bawat letra,
Tulad ng nararapat sa'yo.`,

        'magnolia': `Tulad ng bulaklak na
Namumukadkad sa unang ulan,
Ang pag-ibig ay may sariling panahon.
Hindi mo ito maaaring madaliin,
Ngunit alam mong darating ito.

May mga bagay na
Hindi mo kailangang hanapin.
Sila ang kusang dumarating
Sa tamang sandali,
Sa tamang pagkakataon.

Ang paghihintay ay
Hindi palaging masakit.
Minsan, ito ay isang regalo—
Isang pagkakataong
Maging mas matatag,
Mas handa,
Mas buo.

Ang mga bulaklak ay
Hindi namumukadkad nang sabay-sabay.
Ang bawat isa ay may
Sariling ritmo,
Sariling panahon.

Marahil ang pag-ibig
Ay katulad ng isang bulaklak.
Kailangan nito ng panahon
Upang lumago,
Upang mamukadkad,
Upang maging ganap na maganda.

At kapag ito'y dumating na,
Alam mong ito ang
Iyong hinihintay.`
    };

    // ---- Moods for each song ----
    const moods = {
        'panata': '🌙',
        'coldplay': '🎵',
        'itolamang': '💭',
        'magnolia': '🌸'
    };

    // ---- Song names for display ----
    const songNames = {
        'panata': 'Panata',
        'coldplay': 'Coldplay',
        'itolamang': 'Itolamang',
        'magnolia': 'Magnolia'
    };

    // ---- Song files mapping (EXACT FILENAMES from your Downloads) ----
    const songFiles = {
        'panata': 'panata.mp3',
        'coldplay': 'coldplay.mp3',
        'itolamang': 'itolamang.mp3',
        'magnolia': 'magnolia.mp3'
    };

    // ---- State ----
    let isOpen = false;
    let isTyping = false;
    let typingInterval = null;
    let currentSong = null;
    let currentLetter = '';
    let audio = null;
    let isMuted = false;
    let petalsInterval = null;
    let isFirstOpen = true;

    // ---- Background Petals ----
    function createPetals() {
        const container = document.getElementById('bgPetals');
        const petalEmojis = ['🌸', '🌺', '🌷', '🌹', '🌻', '🌼'];

        for (let i = 0; i < 20; i++) {
            const petal = document.createElement('span');
            petal.className = 'petal';
            petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
            petal.style.left = Math.random() * 100 + '%';
            petal.style.fontSize = (Math.random() * 0.8 + 0.8) + 'rem';
            petal.style.animationDuration = (Math.random() * 8 + 6) + 's';
            petal.style.animationDelay = (Math.random() * 10) + 's';
            container.appendChild(petal);
        }
    }
    createPetals();

    // ---- Confetti ----
    function launchConfetti() {
        const emojis = ['🌸', '✨', '💖', '🌟', '🎵', '💫', '', '🎉'];
        const container = document.getElementById('confettiContainer');

        for (let i = 0; i < 40; i++) {
            const piece = document.createElement('span');
            piece.className = 'confetti-piece';
            piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            piece.style.left = Math.random() * 100 + 'vw';
            piece.style.top = '-20px';
            piece.style.fontSize = (Math.random() * 16 + 14) + 'px';
            piece.style.animationDuration = (Math.random() * 2 + 2.5) + 's';
            piece.style.animationDelay = (Math.random() * 0.5) + 's';
            container.appendChild(piece);

            setTimeout(() => {
                if (piece.parentNode) piece.remove();
            }, 5000);
        }
    }

    // ---- Audio function ----
    function playSong(songId) {
        if (audio) {
            audio.pause();
            audio = null;
        }

        audio = new Audio();
        audio.src = songFiles[songId];
        audio.loop = true;
        audio.volume = isMuted ? 0 : 0.5;

        audio.play().catch(error => {
            console.log('Need user interaction first:', error);
        });

        currentSong = songId;
        songTitleEl.textContent = songNames[songId];
        letterMood.textContent = moods[songId];
        nowPlaying.classList.add('visible');
        musicVisualizer.classList.remove('paused');
        volumeToggle.textContent = isMuted ? '🔇' : '🔊';
    }

    function stopSong() {
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
            audio = null;
        }
        currentSong = null;
        nowPlaying.classList.remove('visible');
    }

    function toggleMute() {
        isMuted = !isMuted;
        if (audio) {
            audio.volume = isMuted ? 0 : 0.5;
        }
        volumeToggle.textContent = isMuted ? '🔇' : '🔊';
    }

    // ---- Typewriter effect ----
    function typeLetter(callback) {
        if (typingInterval) {
            clearInterval(typingInterval);
            typingInterval = null;
        }

        const letterContent = letters[currentSong] || letters['panata'];
        currentLetter = letterContent;

        letterTextEl.innerHTML = '';
        isTyping = true;
        let index = 0;
        const chars = letterContent.split('');
        typingInterval = setInterval(() => {
            if (index < chars.length) {
                letterTextEl.textContent += chars[index];
                index++;
            } else {
                clearInterval(typingInterval);
                typingInterval = null;
                isTyping = false;
                if (callback) callback();
            }
        }, 28);
    }

    // ---- Close envelope ----
    function closeEnvelope() {
        stopSong();
        letterCard.classList.remove('visible');
        envelopeWrapper.classList.remove('envelope-open');
        landing.classList.remove('hidden');
        if (typingInterval) {
            clearInterval(typingInterval);
            typingInterval = null;
        }
        letterTextEl.textContent = '';
        isTyping = false;
        isOpen = false;
        envelopeWrapper.classList.add('envelope-float');
        tapHint.classList.remove('hidden');
        isFirstOpen = true;
    }

    // ---- Open envelope flow ----
    function openEnvelope() {
        if (isOpen) return;
        landing.classList.add('hidden');
        envelopeWrapper.classList.remove('envelope-float');
        envelopeWrapper.classList.add('envelope-open');
        tapHint.classList.add('hidden');

        setTimeout(() => {
            letterCard.classList.add('visible');
            typeLetter(() => {
                if (isFirstOpen) {
                    launchConfetti();
                    isFirstOpen = false;
                }
            });
        }, 500);
        isOpen = true;
    }

    // ---- Modal continue ----
    function handleModalContinue() {
        const selected = songSelect.value;
        if (!selected) return;
        playSong(selected);
        modalOverlay.classList.remove('active');
        openEnvelope();
    }

    // ---- Event listeners ----
    envelopeWrapper.addEventListener('click', function (e) {
        if (isOpen) return;
        modalOverlay.classList.add('active');
    });

    modalContinueBtn.addEventListener('click', handleModalContinue);

    songSelect.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            handleModalContinue();
        }
    });

    readAgainBtn.addEventListener('click', function () {
        if (!isOpen) return;
        if (typingInterval) {
            clearInterval(typingInterval);
            typingInterval = null;
        }
        letterTextEl.textContent = '';
        typeLetter(() => { });
    });

    backBtn.addEventListener('click', function () {
        if (!isOpen) return;
        closeEnvelope();
    });

    volumeToggle.addEventListener('click', toggleMute);

    // Keyboard shortcuts
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && isOpen) {
            closeEnvelope();
        }
        if (e.key === 'r' && isOpen) {
            readAgainBtn.click();
        }
        if (e.key === 'm') {
            toggleMute();
        }
    });

    // Touch/gesture support
    let touchStartX = 0;
    let touchStartY = 0;
    letterCard.addEventListener('touchstart', function (e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });

    letterCard.addEventListener('touchmove', function (e) {
        const touchEndX = e.touches[0].clientX;
        const touchEndY = e.touches[0].clientY;
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;

        if (deltaY > 100 && Math.abs(deltaX) < 50) {
            closeEnvelope();
        }
    });

    // ---- Set date ----
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    letterDate.textContent = today.toLocaleDateString('en-US', options);

    // ---- Init ----
    modalOverlay.classList.remove('active');
    songSelect.value = 'panata';
    letterCard.classList.remove('visible');
    landing.classList.remove('hidden');

    console.log('💌 envelope ready – click to open (music modal first)');
    console.log('🎵 Keyboard shortcuts: ESC to close, R to read again, M to mute');
})();