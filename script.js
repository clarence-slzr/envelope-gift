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
    const DARK_MODE_SONG = 'aphrodite';

    // ---- Gallery Data (6 PHOTOS: b, c, e, i, k, l) ----
    const galleryData = [
        {
            image: 'b.jpg',
            caption: 'A quiet moment, captured in light and shadow. Like the pause between heartbeats.'
        },
        {
            image: 'c.jpg',
            caption: 'In the soft glow of the afternoon, she became art without knowing it.'
        },
        {
            image: 'e.jpg',
            caption: 'Some smiles hold galaxies, and this one holds a universe I want to explore.'
        },
        {
            image: 'i.jpg',
            caption: 'A canvas of existence, painted with the colors of her soul.'
        },
        {
            image: 'k.jpg',
            caption: 'Like a poem written in sunlight, beautiful and fleeting.'
        },
        {
            image: 'l.jpg',
            caption: 'And in that moment, time stopped, and all that remained was her.'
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

    // ---- Render Gallery (Single photo view) ----
    function renderGallery() {
        if (!galleryGrid) return;

        galleryGrid.innerHTML = '';
        galleryData.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `
                <img src="${item.image}" alt="Gallery photo" loading="lazy">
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
            const currentSong = songSelect.value || 'aphrodite';
            playSong(currentSong);
            if (isOpen) {
                if (typingInterval) {
                    clearInterval(typingInterval);
                    typingInterval = null;
                }
                letterTextEl.textContent = '';
                typeLetter(() => { });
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

    // ---- MGA LIHAM ----
    const letters = {
        'aphrodite': `Alam mo ba kung bakit ang mga mata ang unang bahagi ng katawan na natutong umibig?

Hindi dahil sa sila ang pinakamabilis.

Kundi dahil sila ang pinakatapat.

Ang mga kamay ay maaaring magsinungaling. Ang mga labi ay maaaring mag-alinlangan. Ngunit ang mga mata—ang mga mata ay hindi marunong gumawa ng dahilan. Bago pa man mabuo ang isang salita, ang mga mata ay nakapagpasiya na.

At marahil iyan ang dahilan kung bakit ang mamihlapinatapai ay hindi lamang isang salita.

Ito ay isang pag-amin.

Isang pag-amin na ang katahimikan ay hindi kawalan ng salita. Ito ay isang wika isang wika ng mga bagay na hindi pa kayang bigkasin ng bibig, ngunit matagal nang alam ng puso.

Sinasabi ng mga Yaghan na ang pinakamahabang paglalakbay ay hindi ang pagitan ng dalawang lugar. Kundi ang pagitan ng dalawang pusong parehong handa na, ngunit parehong naghihintay.

At sa pagitan na iyon, nabubuhay ang lahat ng hindi nasabi.

Ang lahat ng hindi nagawang hawakan.

Ang lahat ng hindi sinadyang iwanan sa hangin.

Ngunit paano kung ang katahimikan ay hindi sagot?

Paano kung ito ay tanong lamang na naghihintay ng tamang lakas ng loob?

Sapagkat ang pag-ibig ay hindi palaging nagsisimula sa sigaw.

Minsan, ito ay nagsisimula sa isang sulyap na tumagal ng isang segundo nang mas mahaba kaysa nararapat.

Minsan, ito ay nagsisimula sa isang kamay na halos umabot.

Minsan, ito ay nagsisimula sa isang salitang hindi mo alam na kailangan mong sabihin hanggang sa makita mo ang mga mata ng taong dapat mong sabihan.

Kaya't kung sakaling tayo ay magtagpo sa sandaling iyon

ang sandaling ang ating mga mata ay nagtanong na ng lahat,

at ang ating mga labi ay naghihintay pa rin

nais kong malaman mo ito:

Hindi ako natatakot sa katahimikan.

Natatakot ako sa mga bagay na hindi na natutong magsalita.

Natatakot ako sa mga salitang nanatili sa bibig,

hanggang sa sila ay nalimutan na.

Kaya't kung dumating ang sandaling iyon

at umaasa akong darating ito

huwag nating hayaang ang ating mga mata lamang ang maglakas-loob.

Sapagkat ang pag-ibig na nananatili lamang sa sulyap

ay isang pag-ibig na natutong mabuhay nang hindi humihinga.

At hindi iyon ang pag-ibig na para sa atin.

Alam mo, sa tuwing tahimik tayo, iniisip ko kung ano ang hindi mo sinasabi. Kung may mga salitang pinipigilan mo tulad ng mga salitang pinipigilan ko rin. At sa katahimikang iyon, parang nagkakaroon ng sariling wika ang ating mga puso. Isang wikang hindi kailangan ng tunog, ngunit puno ng kahulugan.

Natatakot ako na baka isipin mong laro lang ang lahat ng ito. Na baka akala mo ay walang lalim ang bawat pag-uusap natin. Ngunit ang totoo, ang bawat salitang hindi mo sinasabi ay siyang binubuo ko ng mga tanong sa isip ko. Ang bawat pagtawa mo, ang bawat sandaling tumitingin ka sa akin na parang may gustong sabihin lahat ng iyon ay may bigat.

At ang bigat na iyon, hindi ko kayang ipanggap na wala lang.

Kaya't kung nababasa mo ito, sana ay malaman mong hindi ito laro.

Sana ay malaman mong ang bawat salitang isinusulat ko ay may dugo at pawis at luha sa likod nito.

Sana ay malaman mong hindi ako natatakot sa sagot.

Natatakot ako sa panahong sasabihin mong wala lang pala ang lahat ng ito.`,

        'blue': `Ang mga bituin ay hindi namamatay.

Nagkukunwari lang silang nawawala.

Sapagkat ang liwanag na iniwan nila ay patuloy na naglalakbay—sa kabila ng distansya, sa kabila ng panahon, sa kabila ng lahat ng bagay na nagsasabing wala na.

Nakakatawa.

Ang mga astronomo ay gumugugol ng kanilang buong buhay sa pag-aaral ng liwanag na matagal nang wala.

At ako naman, ginugugol ko ang aking mga gabi sa pag-aaral ng liwanag na iniwan mo.

Sapagkat ang pag-ibig ay hindi rin naman talaga nagsisimula sa kasalukuyan.

Nagsisimula ito sa isang alaala ng isang bagay na hindi pa nangyayari.

Sa isang pangungusap na hindi mo pa nasasabi, ngunit alam mong totoo.

Sa isang distansya na hindi mo kayang sukatin, ngunit alam mong may naghihintay sa dulo.

Napagtanto ko na ang bawat pag-uusap natin ay isang pagdating ng liwanag.

Hindi ko nakikilala ang kung sino ka ngayon.

Nakikilala ko ang liwanag ng kung sino ka

ang liwanag na naglakbay ng mga taon bago makarating sa akin.

At marahil iyon ang dahilan kung bakit ang pag-unawa ay hindi nagmamadali.

Dahil ang liwanag ay hindi nagmamadali.

Ito ay dumarating kapag handa na ang lahat.

Kapag ang distansya ay nasukat na.

Kapag ang dilim ay nagsawa nang maghintay.

Kaya't kung mayroon mang bahagi ng iyo na hindi ko pa nakikita, hayaan mo itong maglakbay.

Hindi ko kailangan ang agarang kasagutan.

Kailangan ko ang liwanag na darating

kahit gaano pa katagal.

Sapagkat kung ang mga bituin ay nagtuturo sa akin ng isang bagay,

iyon ay ang katotohanang ang pinakamagandang liwanag

ay ang mga liwanag na naglakbay ng pinakamalayo

bago tuluyang makarating sa mga mata ng isang taong handa nang tumingin.

At alam mo ba, sa tuwing nag-uusap tayo, pakiramdam ko ay may bahagi ng iyo na hindi ko pa naaabot. May distansya na hindi ko kayang sukatin hindi pisikal, kundi emosyonal. At sa distansyang iyon, nagtataka ako kung may mga bagay bang hindi mo sinasabi dahil sa tingin mo'y hindi ko maiintindihan.

Ngunit gusto kong malaman mo na handa akong maghintay. Handa akong tumanggap ng liwanag na darating kahit gaano pa katagal. Dahil ang mga bagay na mahalaga ay hindi dumarating nang madalian. Ang mga bagay na totoo ay nangangailangan ng panahon.

At sa panahong iyon, matutuklasan ko kung sino ka talaga—hindi ang kung sino ka ngayon, kundi ang kung sino ka sa kabuuan ng iyong paglalakbay.

Kaya't kung nag-aalala ka na baka hindi ko maintindihan, huwag. Dahil ang pag-unawa ay hindi nangyayari sa isang iglap. Ito ay nangyayari sa bawat pag-uusap, sa bawat pagtawa, sa bawat sandaling pinipili mong magtiwala.

At kahit gaano katagal, handa akong maghintay para sa liwanag na iyon.`,

        'troubadour': `Alam mo ba kung ano ang pinakamahirap na bahagi ng pagsusulat?

Hindi ang paghahanap ng tamang salita.

Hindi ang pagbuo ng wastong pangungusap.

Kundi ang pagtanggap na ang lahat ng iyong isinusulat ay laging darating nang huli.

Huli para sa sandaling iyon.

Huli para sa damdaming iyon.

Huli para sa taong dapat sanang nakabasa nito noong kailangan pa nila.

Ngunit patuloy pa rin akong nagsusulat.

Dahil ang pagsusulat ay hindi para sa kasalukuyan.

Ang pagsusulat ay para sa kinabukasan.

Para sa isang araw na babalikan mo ang mga salitang ito at sasabihin mo:

"Ah, ito na pala ang ibig niyang sabihin noon."

Sapagkat ang pag-ibig ay hindi nabubuhay sa mga salita.

Nabubuhay ito sa pagitan ng mga salita.

Sa kung ano ang hindi naisulat.

Sa kung ano ang hindi nasabi.

Sa kung ano ang nanatili sa pagitan ng dalawang pusong

parehong naghahanap ng paraan upang magkaintindihan.

Kaya't kung binabasa mo ito ngayon,

alam mo na ang bawat linyang ito ay isang piraso ng isang bagay na matagal ko nang gustong sabihin

ngunit hindi ko alam kung paano.

Hanggang sa ngayon.

Alam mo, madalas kong isipin na ang mga salita ay hindi sapat. Na kahit gaano ko pa kaganda isulat ang nararamdaman ko, may mga bagay pa rin na hindi kayang ipahayag ng wika. Ngunit patuloy pa rin akong nagsusulat hindi dahil sa naniniwala akong may magbabago, kundi dahil ito na lang ang paraan ko upang ipakita na ang lahat ng ito ay totoo.

Na hindi ito laro.

Na ang bawat salita ay may pinaghuhugutan ng bigat.

Na ang bawat letra ay may bahagi ng akin na hindi ko kayang ibigay sa ibang paraan.

Kaya't kung nababasa mo ito ngayon, sana ay malaman mong ang bawat linyang ito ay isang piraso ng aking puso na hindi ko kayang ipadala nang direkta. Sana ay malaman mong ang pagsusulat ko ay hindi libangan ito ang tanging paraan ko upang sabihin sa'yo ang mga bagay na hindi ko kayang bigkasin.

At sana, sa pagitan ng mga salitang ito, maramdaman mo ang totoo.`,

        'meaningful': `Nakakaawa ang mga lansangan na hindi mo kilala.

Hindi dahil sa dinadala ka nila sa maling lugar.

Kundi dahil ipinapaalala nila sa iyo ang mga lugar na dapat sana'y kasama mo.

Ang pagkaligaw ay hindi tungkol sa heograpiya.

Ito ay tungkol sa pag-iisip ng isang tao sa gitna ng lahat ng hindi mo maintindihan.

At sa hindi malamang paraan, ang pag-iisip na iyon ay nagiging mas pamilyar kaysa sa anumang karatula o direksyon.

Nakakatawa, hindi ba?

Na sa gitna ng isang lungsod na hindi mo kilala,

sa ilalim ng ulan na hindi mo inaasahan,

ang una mong naisip ay kung paano mo ito ikukuwento sa kanya

na para bang ang pag-ikwento ay mas mahalaga kaysa sa mismong karanasan.

Ngunit marahil iyon ang kahulugan ng pag-ibig.

Hindi ang mga magagandang sandali.

Kundi ang mga sandaling gusto mong ibahagi ang iyong pagkaligaw.

Ang mga sandaling gusto mong may makarinig ng iyong pagod.

Ang mga sandaling gusto mong may umunawa sa iyong kalituhan.

Kaya't kung sakaling magtagpo muli ang ating mga daan,

nais kong malaman mo na ang bawat lansangang tinahak ko

na hindi ka kasama

ay isang lansangang pinili kong balikan,

hindi dahil sa mayroon akong nakalimutan,

kundi dahil alam kong may naghihintay sa dulo.

At ang paghihintay na iyon

ang paghihintay na iyon ang nagbibigay kahulugan sa bawat pagkaligaw.

Alam mo, sa tuwing naliligaw ako sa buhay man o sa isip—ang unang bagay na hinahanap ko ay ang alaala mo. Hindi dahil sa alam kong makakapagbigay ka ng sagot, kundi dahil sa presensya mo lang, parang nagiging mas maayos ang lahat.

At natatakot ako na baka isipin mong wala lang ito. Na baka akala mo ang lahat ng ito ay isang laro—isang libangan sa mga panahong walang magawa. Ngunit ang totoo, ang bawat pag-iisip ko sa'yo ay may halaga. Ang bawat sandaling naaalala kita ay may bigat.

Kaya't kung nababasa mo ito, sana ay malaman mong hindi ito laro.

Sana ay malaman mong ang bawat pagkaligaw ko ay may kasamang paghahanap.

At ang paghahanap na iyon ang paghahanap na iyon ay patungo sa'yo.

Dahil sa lahat ng mga lansangang tinahak ko, ikaw lang ang naging tahanan na hindi ko kailangang hanapin. Ikaw lang ang naging sagot sa mga tanong na hindi ko alam na mayroon ako.

Kaya't kung sakaling magtagpo muli ang ating mga daan, huwag mong isipin na ito ay nagkataon lamang.

Dahil ang bawat pagkaligaw ko ay may dahilan.

At ang dahilang iyon—ang dahilang iyon ay ikaw.`
    };

    // ---- Moods for each song ----
    const moods = {
        'aphrodite': '',
        'blue': '',
        'troubadour': '',
        'meaningful': ''
    };

    // ---- Song names for display ----
    const songNames = {
        'aphrodite': 'Aphrodite',
        'blue': 'Blue',
        'troubadour': 'Troubadour',
        'meaningful': 'Meaningful'
    };

    // ---- Song files mapping ----
    const songFiles = {
        'aphrodite': 'aphrodite.mp3',
        'blue': 'blue.mp3',
        'troubadour': 'troubadour.mp3',
        'meaningful': 'meaningful.mp3'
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

        const filePath = songFiles[songId];
        console.log('🎵 Playing:', songId, 'File:', filePath);

        audio = new Audio(filePath);
        audio.loop = true;
        audio.volume = isMuted ? 0 : 0.15;

        audio.play().then(() => {
            console.log('✅ Audio playing successfully');
        }).catch(error => {
            console.log('❌ Audio error:', error);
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
            audio.volume = isMuted ? 0 : 0.15;
        }
        volumeToggle.textContent = isMuted ? '🔇' : '🔊';
    }

    // ---- Typewriter effect ----
    function typeLetter(callback) {
        if (typingInterval) {
            clearInterval(typingInterval);
            typingInterval = null;
        }

        const letterContent = letters[currentSong] || letters['aphrodite'];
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

    songSelect.addEventListener('change', function () {
        if (isOpen && document.documentElement.getAttribute('data-theme') !== 'dark') {
            playSong(this.value);
            if (typingInterval) {
                clearInterval(typingInterval);
                typingInterval = null;
            }
            letterTextEl.textContent = '';
            typeLetter(() => { });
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
    songSelect.value = 'aphrodite';
    letterCard.classList.remove('visible');
    landing.classList.remove('hidden');
    resetTimer();

    console.log('💌 envelope ready – click to open');
    console.log('🎵 Songs: Aphrodite | Blue | Troubadour | Meaningful');
    console.log('🌙 Dark mode: 6 photos with auto-scroll');
    console.log('☀️ Light mode: Letter only (any song)');
    console.log('🎵 Keyboard: ESC to close, R to read again, M to mute, S to share, D for Dark Mode');
})();