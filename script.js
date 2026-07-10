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

    // ---- Deep Tagalog Poems per song ----
    const letters = {
        'aphrodite': `Kung ang langit ay may boses,
Marahil ito ay ang iyong pangalan—
Isang bulong na hindi nauubos,
Isang awit na hindi natatapos.

May mga gabing kay tagal kong hinintay
Ang isang sagot mula sa mga bituin.
Ngunit sa bawat pagsikat ng araw,
Nalaman kong ang hinahanap ko pala
Ay hindi nasa langit—
Kundi sa isang sulyap,
Isang ngiti,
Isang presensyang kayang pumawi
Sa pinakamadilim na dusa.

Ang pag-ibig ay hindi isang tanong
Na nangangailangan ng sagot.
Ito ay isang katotohanang
Hindi mo kayang ipaliwanag
Ngunit ramdam mo sa bawat hibla
Ng iyong pagkatao.

Marahil ang ilang bagay ay
Hindi kailangang pangalanan.
Tulad ng hanging humahaplos
Sa iyong mukha sa madaling araw—
Alam mong totoo ito,
Kahit hindi mo ito nakikita.

— sa isang diyosang hindi ko kilala,
ngunit parang nakilala ko na
sa ibang buhay. 🌙`,

        'ballkat-baywang': `Ang katawan ay may sariling alaala—
Natatandaan nito ang bawat haplos,
Bawat yakap,
Bawat sandaling tila tumigil ang oras.

May mga ritmong hindi kayang sabihin ng mga salita,
Mga indayog na nagiging tulang
Hindi na kailangang bigkasin.
Ang pag-ibig ay hindi lamang
Nakikita sa mga mata—
Nararamdaman din ito sa galaw ng katawan,
Sa kung paano ito sumasayaw
Kahit walang musikang tumutugtog.

Ang distansya ay hindi hadlang
Kung ang kaluluwa ay magkakasundo.
Ang katawan ay nakakahanap ng paraan
Upang magtagpo kahit magkalayo—
Tulad ng hangin na humahaplos
Sa balat sa gitna ng gabi,
Alam mong naroon siya,
Kahit hindi mo siya nakikita.

Marahil ang pag-ibig ay
Hindi kailangang ipaliwanag.
Ito ay nararamdaman lamang—
Sa bawat hakbang,
Sa bawat indayog,
Sa bawat sandaling tila
Ang mundo ay tumigil
Para sa inyong dalawa.

— sa isang sayaw na hindi ko alam
kung kailan magsisimula,
ngunit alam kong hindi ko
nais na matapos. 💃`,

        'happy-ending': `Ang wakas ay hindi laging
Katapusan ng kwento—
Minsan, ito ang simula ng isa pang himala
Na hindi mo inaasahan.

May mga pag-ibig na dumadaan
Na parang bituin sa kalangitan—
Mabilis, ngunit nag-iiwan ng liwanag
Na hindi mo kayang kalimutan.
Kahit na kumupas na ito,
Ang alaala nito ay nananatili
Sa iyong puso,
Sa iyong kaluluwa,
Sa bawat paghinga mo.

Ang pag-ibig ay hindi
Nasusukat sa tagal ng panahon.
Ito ay nasusukat sa lalim—
Kung gaano ka nito binago,
Kung gaano ka nito pinabago,
Kung paano ka nito ginawang
Mas buo kaysa dati.

Kung ang wakas ay darating,
Nawa'y tanggapin mo ito
Nang may ngiti sa iyong mga labi.
Hindi dahil sa wala nang pag-asa,
Kundi dahil alam mong
Ang bawat pagtatagpo ay may dahilan,
Ang bawat pag-ibig ay may aral,
At ang bawat wakas ay may bagong simula
Na naghihintay sa iyo.

— para sa isang kwentong
hindi ko alam kung paano isusulat,
ngunit handa akong basahin
hanggang sa huling pahina. 💫`
    };

    // ---- state ----
    let isOpen = false;
    let isTyping = false;
    let typingInterval = null;
    let currentSong = null;
    let currentLetter = '';
    let audio = null;

    // ---- Audio function using MP3 filenames ----
    function playSong(songId) {
        // Stop current song if playing
        if (audio) {
            audio.pause();
            audio = null;
        }

        // Create new audio element
        audio = new Audio();

        // Set song source based on selection
        if (songId === 'aphrodite') {
            audio.src = 'Aphrodite.mp3';
        } else if (songId === 'ballkat-baywang') {
            audio.src = 'ballkat-baywang.mp3';
        } else if (songId === 'happy-ending') {
            audio.src = 'happy-ending.mp3';
        }

        // Loop and set volume
        audio.loop = true;
        audio.volume = 0.5;

        // Play the song
        audio.play().catch(error => {
            console.log('Need user interaction first:', error);
        });

        currentSong = songId;
    }

    function stopSong() {
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
            audio = null;
        }
        currentSong = null;
    }

    // ---- typewriter effect ----
    function typeLetter(callback) {
        if (typingInterval) {
            clearInterval(typingInterval);
            typingInterval = null;
        }

        // Get the letter based on current song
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

    // ---- reset letter (back) ----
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
    }

    // ---- open envelope flow ----
    function openEnvelope() {
        if (isOpen) return;
        landing.classList.add('hidden');
        envelopeWrapper.classList.remove('envelope-float');
        envelopeWrapper.classList.add('envelope-open');
        setTimeout(() => {
            letterCard.classList.add('visible');
            typeLetter(() => { });
        }, 500);
        isOpen = true;
    }

    // ---- modal continue ----
    function handleModalContinue() {
        const selected = songSelect.value;
        if (!selected) return;
        playSong(selected);
        modalOverlay.classList.remove('active');
        openEnvelope();
    }

    // ---- event listeners ----
    envelopeWrapper.addEventListener('click', function (e) {
        if (isOpen) return;
        modalOverlay.classList.add('active');
    });

    modalContinueBtn.addEventListener('click', handleModalContinue);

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

    // ---- init ----
    modalOverlay.classList.remove('active');
    songSelect.value = 'aphrodite';
    letterCard.classList.remove('visible');
    landing.classList.remove('hidden');

    console.log('💌 envelope ready – click to open (music modal first)');
})();