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
    const timerContainer = document.getElementById('timerContainer');
    const timerDisplay = document.getElementById('timerDisplay');
    const shareBtn = document.getElementById('shareBtn');
    const shareOverlay = document.getElementById('shareOverlay');
    const shareCloseBtn = document.getElementById('shareCloseBtn');
    const copyLinkBtn = document.getElementById('copyLinkBtn');
    const shareTwitterBtn = document.getElementById('shareTwitterBtn');
    const shareFacebookBtn = document.getElementById('shareFacebookBtn');
    const shareMessage = document.getElementById('shareMessage');
    const darkToggle = document.getElementById('darkToggle');
    const galleryGrid = document.getElementById('galleryGrid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const gallerySection = document.getElementById('gallerySection');

    // ---- Only ONE song in dark mode ----
    const DARK_MODE_SONG = 'ohgiliw';

    // ---- Full Gallery Data (All photos for dark mode) ----
    const galleryData = [
        {
            image: 'c.jpg',
            caption: 'A quiet moment, captured in light and shadow. Like the pause between heartbeats.',
            alt: 'Photo C'
        },
        {
            image: 'u.jpg',
            caption: 'In the soft glow of the afternoon, she became art without knowing it.',
            alt: 'Photo U'
        },
        {
            image: 't.jpg',
            caption: 'Some smiles hold galaxies, and this one holds a universe I want to explore.',
            alt: 'Photo T'
        },
        {
            image: 'e.jpg',
            caption: 'A canvas of existence, painted with the colors of her soul.',
            alt: 'Photo E'
        },
        {
            image: 'k.jpg',
            caption: 'Like a poem written in sunlight, beautiful and fleeting.',
            alt: 'Photo K'
        },
        {
            image: 'o.jpg',
            caption: 'And in that moment, time stopped, and all that remained was her.',
            alt: 'Photo O'
        }
    ];

    let currentLightboxIndex = 0;
    let autoScrollInterval = null;
    let isAutoScrolling = false;
    let currentScrollIndex = 0;

    // ---- Auto-Scroll Function ----
    function startAutoScroll() {
        if (isAutoScrolling) return;
        if (!galleryGrid) return;
        
        const items = galleryGrid.querySelectorAll('.gallery-item');
        if (items.length === 0) return;
        
        isAutoScrolling = true;
        currentScrollIndex = 0;
        
        items.forEach((item, i) => {
            item.classList.remove('gallery-active');
            item.style.opacity = '0.3';
            item.style.transform = 'scale(0.9)';
        });
        items[0].classList.add('gallery-active');
        items[0].style.opacity = '1';
        items[0].style.transform = 'scale(1)';
        
        autoScrollInterval = setInterval(() => {
            if (!galleryGrid) return;
            const currentItems = galleryGrid.querySelectorAll('.gallery-item');
            if (currentItems.length === 0) return;
            
            currentItems.forEach(item => {
                item.classList.remove('gallery-active');
                item.style.opacity = '0.3';
                item.style.transform = 'scale(0.9)';
            });
            
            currentScrollIndex = (currentScrollIndex + 1) % currentItems.length;
            
            currentItems[currentScrollIndex].classList.add('gallery-active');
            currentItems[currentScrollIndex].style.opacity = '1';
            currentItems[currentScrollIndex].style.transform = 'scale(1)';
            
            currentItems[currentScrollIndex].scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
            
        }, 4500);
    }

    function stopAutoScroll() {
        isAutoScrolling = false;
        if (autoScrollInterval) {
            clearInterval(autoScrollInterval);
            autoScrollInterval = null;
        }
        if (galleryGrid) {
            galleryGrid.querySelectorAll('.gallery-item').forEach(item => {
                item.classList.remove('gallery-active');
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            });
        }
    }

    // ---- Render Gallery ----
    function renderGallery() {
        if (!galleryGrid) return;
        
        galleryGrid.innerHTML = '';
        galleryData.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `
                <img src="${item.image}" alt="${item.alt}" loading="lazy">
                <span class="gallery-number">#${String(index + 1).padStart(2, '0')}</span>
                <div class="gallery-caption">${item.caption}</div>
            `;
            div.addEventListener('click', () => openLightbox(index));
            galleryGrid.appendChild(div);
        });
        
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            setTimeout(() => startAutoScroll(), 1000);
        }
    }

    // ---- Lightbox Functions ----
    function openLightbox(index) {
        stopAutoScroll();
        currentLightboxIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            setTimeout(() => startAutoScroll(), 1000);
        }
    }

    function updateLightbox() {
        const item = galleryData[currentLightboxIndex];
        lightboxImage.src = item.image;
        lightboxImage.alt = item.alt;
        lightboxCaption.textContent = item.caption;
    }

    function nextImage() {
        currentLightboxIndex = (currentLightboxIndex + 1) % galleryData.length;
        updateLightbox();
    }

    function prevImage() {
        currentLightboxIndex = (currentLightboxIndex - 1 + galleryData.length) % galleryData.length;
        updateLightbox();
    }

    // ---- Dark Mode ----
    function toggleDarkMode() {
        const html = document.documentElement;
        const isDark = html.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            html.removeAttribute('data-theme');
            darkToggle.textContent = '🌙';
            localStorage.setItem('theme', 'light');
            stopAutoScroll();
            showLightMode();
            const currentSong = songSelect.value || 'ohgiliw';
            playSong(currentSong);
            if (isOpen) {
                if (typingInterval) {
                    clearInterval(typingInterval);
                    typingInterval = null;
                }
                letterTextEl.textContent = '';
                typeLetter(() => {});
            }
        } else {
            html.setAttribute('data-theme', 'dark');
            darkToggle.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
            showDarkMode();
            playSong(DARK_MODE_SONG);
            setTimeout(() => startAutoScroll(), 1500);
        }
    }

    // ---- Light Mode: Show ONLY letter ----
    function showLightMode() {
        if (letterTextEl) letterTextEl.style.display = 'block';
        document.querySelectorAll('.letter-divider').forEach(el => el.style.display = 'block');
        const signature = document.querySelector('.letter-signature');
        if (signature) signature.style.display = 'block';
        const header = document.querySelector('.letter-header');
        if (header) header.style.display = 'flex';
        if (readAgainBtn) readAgainBtn.style.display = 'inline-block';
        if (gallerySection) gallerySection.style.display = 'none';
        stopAutoScroll();
    }

    // ---- Dark Mode: Show ONLY gallery ----
    function showDarkMode() {
        if (letterTextEl) letterTextEl.style.display = 'none';
        document.querySelectorAll('.letter-divider').forEach(el => el.style.display = 'none');
        const signature = document.querySelector('.letter-signature');
        if (signature) signature.style.display = 'none';
        const header = document.querySelector('.letter-header');
        if (header) header.style.display = 'none';
        if (readAgainBtn) readAgainBtn.style.display = 'none';
        if (gallerySection) {
            gallerySection.style.display = 'block';
            renderGallery();
        }
    }

    // Load saved theme
    function loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            darkToggle.textContent = '☀️';
            showDarkMode();
            if (isOpen) {
                playSong(DARK_MODE_SONG);
                setTimeout(() => startAutoScroll(), 1500);
            }
        } else {
            document.documentElement.removeAttribute('data-theme');
            darkToggle.textContent = '🌙';
            showLightMode();
        }
    }

    // ---- Letter content (NEUTRAL, MYSTERIOUS, MAKES HER WONDER) ----
    const letters = {
        'ohgiliw': `May mga bagay na hindi mo kayang ipaliwanag.
Mga sandaling tila ba may kahulugan,
Ngunit hindi mo alam kung ano.

May mga taong dumadaan sa buhay mo
Na parang hangin ramdam mo,
Ngunit hindi mo kayang hawakan.
At may mga taong, kahit malayo,
Parang nariyan lang palagi.

Napapansin mo ba ang maliliit na bagay?
Ang paraan ng pagtingin,
Ang mga salitang hindi mo sinasabi,
Ang mga tanong na hindi mo tinatanong?

Marahil ang sagot ay nasa harap mo lang.
Marahil hindi mo lang ito nakikita,
O baka naman, ayaw mo lang itong makita.

Pero minsan, ang mga bagay na
Hindi mo kayang ipaliwanag
Ay siyang mga bagay na
Dapat mong pakinggan.`,

        'pangakosayo': `May mga pangakong hindi mo kailangan sabihin.
May mga salitang nananatili sa hangin,
Hindi binibigkas, ngunit nararamdaman.

May mga oras na ang katahimikan
Ay mas malakas pa sa sigaw.
May mga sandali na ang pagtingin
Ay mas maraming sinasabi kaysa salita.

Hindi lahat ng bagay ay kailangan ng paliwanag.
May mga bagay na basta na lang nararamdaman
Tulad ng pagbabago ng panahon,
Tulad ng pagdating ng umaga.

Kung may isang bagay na natutunan ko,
Iyon ay ang pagtitiwala sa mga bagay na
Hindi ko lubos na nauunawaan.
Ang pagtanggap na may mga tanong na
Hindi kailangang sagutin agad.

At sa mga sandaling iyon,
Nalaman kong ang pinakamalalim na pangako
Ay ang mga hindi mo kailangang sabihin.`,

        'lovemeforwhatiam': `May mga bahagi ng ating sarili
Na hindi natin ipinapakita sa lahat.
Mga sugat na hindi pa gumagaling,
Mga kwentong hindi pa handang ikwento.

Ngunit may mga taong
Kahit hindi mo ipakita ang lahat,
Parang nakikita pa rin nila.
Hindi dahil sa naghahanap sila,
Kundi dahil alam nilang
Mayroong higit pa sa nakikita.

Hindi ko alam kung napapansin mo,
Ngunit may mga bagay na
Hindi mo kailangang ipaliwanag.
May mga bagay na
Hindi mo kailangang patunayan.

Ang pinakamagandang bagay
Ay ang pagiging totoo
Hindi perpekto, ngunit totoo.
Hindi kumpleto, ngunit narito.

At sa pagiging totoo,
Natuklasan kong
Ang pinakamahalagang bagay
Ay ang tanggapin ang sarili.`,

        'panalangin': `May mga bagay na hindi mo kayang kontrolin.
Mga pangyayaring hindi mo inaasahan,
Mga taong dumadating at umaalis
Nang walang paalam.

Ngunit sa kabila ng lahat ng ito,
May isang bagay na nananatili
Ang paniniwala na may dahilan ang lahat.
Na ang bawat pagdating ay may aral,
Ang bawat pag-alis ay may dahilan.

Hindi ko alam kung naniniwala ka,
Ngunit may mga bagay na
Hindi natin kailangang maunawaan
Upang maramdaman ang kahulugan nito.

Tulad ng hangin,
Hindi mo ito nakikita
Ngunit alam mong naroon ito.
Tulad ng liwanag,
Hindi mo ito mahawakan
Ngunit ramdam mo ang init nito.

Marahil ang pagtitiwala
Ay hindi tungkol sa pag-alam ng lahat.
Ito ay tungkol sa pagtanggap
Na may mga bagay na
Hindi natin kailangang malaman.`
    };

    // ---- Moods for each song ----
    const moods = {
        'ohgiliw': '',
        'pangakosayo': '',
        'lovemeforwhatiam': '',
        'panalangin': ''
    };

    // ---- Song names for display ----
    const songNames = {
        'ohgiliw': 'Oh, Giliw',
        'pangakosayo': 'Pangako Sa\'yo',
        'lovemeforwhatiam': 'Love Me For What I Am',
        'panalangin': 'Panalangin'
    };

    // ---- Song files mapping ----
    const songFiles = {
        'ohgiliw': 'ohgiliw.mp3',
        'pangakosayo': 'pangakosayo.mp3',
        'lovemeforwhatiam': 'lovemeforwhatiam.mp3',
        'panalangin': 'panalangin.mp3'
    };

    // ---- State ----
    let isOpen = false;
    let isTyping = false;
    let typingInterval = null;
    let currentSong = null;
    let currentLetter = '';
    let audio = null;
    let isMuted = false;
    let isFirstOpen = true;
    let timerInterval = null;
    let seconds = 0;
    let isTimerRunning = false;

    // ---- Timer Functions ----
    function startTimer() {
        if (isTimerRunning) return;
        isTimerRunning = true;
        timerContainer.classList.add('visible');
        timerInterval = setInterval(() => {
            seconds++;
            const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
            const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
            const secs = String(seconds % 60).padStart(2, '0');
            timerDisplay.textContent = `${hrs}:${mins}:${secs}`;
        }, 1000);
    }

    function stopTimer() {
        isTimerRunning = false;
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
        timerContainer.classList.remove('visible');
    }

    function resetTimer() {
        stopTimer();
        seconds = 0;
        timerDisplay.textContent = '00:00:00';
        timerContainer.classList.remove('visible');
    }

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
        const emojis = ['🌸', '✨', '💖', '🌟', '🎵', '💫', '🌈', '🎉'];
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

    // ---- Share Functions ----
    function getShareMessage() {
        const song = songTitleEl.textContent;
        return `"I made something for you. 💌\n\nListening to "${song}" while reading this letter...\n\n✨ ${window.location.href}"`;
    }

    function openShareModal() {
        shareMessage.textContent = getShareMessage();
        shareOverlay.classList.add('active');
    }

    function closeShareModal() {
        shareOverlay.classList.remove('active');
    }

    function copyLink() {
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            const originalText = copyLinkBtn.textContent;
            copyLinkBtn.textContent = '✅ Copied!';
            setTimeout(() => {
                copyLinkBtn.textContent = originalText;
            }, 2000);
        }).catch(() => {
            const textArea = document.createElement('textarea');
            textArea.value = url;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            const originalText = copyLinkBtn.textContent;
            copyLinkBtn.textContent = '✅ Copied!';
            setTimeout(() => {
                copyLinkBtn.textContent = originalText;
            }, 2000);
        });
    }

    function shareTwitter() {
        const text = encodeURIComponent(`"I made something for you. 💌" - Listening to "${songTitleEl.textContent}"`);
        const url = encodeURIComponent(window.location.href);
        window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    }

    function shareFacebook() {
        const url = encodeURIComponent(window.location.href);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    }

    // ---- Audio function ----
    function playSong(songId) {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark && songId !== DARK_MODE_SONG) {
            songId = DARK_MODE_SONG;
            songSelect.value = DARK_MODE_SONG;
        }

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

        const letterContent = letters[currentSong] || letters['ohgiliw'];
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
        stopTimer();
        resetTimer();
        stopAutoScroll();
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
        closeShareModal();
        closeLightbox();
        loadTheme();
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
            startTimer();
            
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                showDarkMode();
                playSong(DARK_MODE_SONG);
                setTimeout(() => startAutoScroll(), 1500);
            } else {
                showLightMode();
                typeLetter(() => {
                    if (isFirstOpen) {
                        launchConfetti();
                        isFirstOpen = false;
                    }
                });
            }
        }, 500);
        isOpen = true;
    }

    // ---- Modal continue ----
    function handleModalContinue() {
        const selected = songSelect.value;
        if (!selected) return;
        
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const songToPlay = isDark ? DARK_MODE_SONG : selected;
        
        playSong(songToPlay);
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

    songSelect.addEventListener('change', function() {
        if (isOpen && document.documentElement.getAttribute('data-theme') !== 'dark') {
            playSong(this.value);
            if (typingInterval) {
                clearInterval(typingInterval);
                typingInterval = null;
            }
            letterTextEl.textContent = '';
            typeLetter(() => {});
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

    darkToggle.addEventListener('click', toggleDarkMode);

    shareBtn.addEventListener('click', function () {
        if (!isOpen) return;
        openShareModal();
    });

    shareCloseBtn.addEventListener('click', closeShareModal);
    shareOverlay.addEventListener('click', function (e) {
        if (e.target === shareOverlay) {
            closeShareModal();
        }
    });

    copyLinkBtn.addEventListener('click', copyLink);
    shareTwitterBtn.addEventListener('click', shareTwitter);
    shareFacebookBtn.addEventListener('click', shareFacebook);

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', prevImage);
    lightboxNext.addEventListener('click', nextImage);
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (lightbox.classList.contains('active')) {
                closeLightbox();
            } else if (shareOverlay.classList.contains('active')) {
                closeShareModal();
            } else if (isOpen) {
                closeEnvelope();
            }
        }
        if (e.key === 'ArrowLeft' && lightbox.classList.contains('active')) {
            prevImage();
        }
        if (e.key === 'ArrowRight' && lightbox.classList.contains('active')) {
            nextImage();
        }
        if (e.key === 'r' && isOpen) {
            readAgainBtn.click();
        }
        if (e.key === 'm') {
            toggleMute();
        }
        if (e.key === 's' && isOpen) {
            openShareModal();
        }
        if (e.key === 'd') {
            toggleDarkMode();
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
    loadTheme();
    modalOverlay.classList.remove('active');
    songSelect.value = 'ohgiliw';
    letterCard.classList.remove('visible');
    landing.classList.remove('hidden');
    resetTimer();

    console.log(' envelope ready – click to open');
    console.log(' Songs: Oh, Giliw | Pangako Sa\'yo | Love Me For What I Am | Panalangin');
    console.log(' Dark mode: Gallery with auto-scroll (Oh, Giliw only)');
    console.log(' Light mode: Letter only (any song)');
    console.log(' Keyboard: ESC to close, R to read again, M to mute, S to share, D for Dark Mode');
})();