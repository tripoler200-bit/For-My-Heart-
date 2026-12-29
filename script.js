/* পালিয়ে যাওয়া 'না' বাটন ও গিফট আনলক লজিক */
(function() {
  const quizBox = document.getElementById('loveQuizBox');
  const quizSub = document.getElementById('loveQuizSub');
  const btnYes = document.getElementById('btnYesLove');
  const btnNo = document.getElementById('btnNoLove');

  // আপনার পেজের 'Open Your Gift' বাটনটি স্বয়ংক্রিয়ভাবে খুঁজে নেওয়া
  const giftBtn = Array.from(document.querySelectorAll('button')).find(
    b => b.textContent.includes('Open Your Gift') || b.id.toLowerCase().includes('gift')
  );

  if (giftBtn) {
    giftBtn.style.display = 'none';
  }

  const funnyLines = [
    "ইশ! এতো সহজে 'না' বলা যাবে না 😜",
    "ভালো করে ভাবো, আমি কিন্তু রাগ করবো! 🥺",
    "হাত ফসকে যাচ্ছে নাকি? 'হ্যাঁ' তে চাপো! 😂",
    "না বাটনে ক্লিক করা নিষেধ! ❤️",
    "আর কত দৌড়াবা? স্বীকার করেই নাও! 🥰"
  ];
  let noCount = 0;

  function moveNoButton() {
    noCount++;
    // মজার টেক্সট পরিবর্তন
    quizSub.textContent = funnyLines[noCount % funnyLines.length];

    // 'হ্যাঁ' বাটনকে একটু একটু বড় করা
    const scale = Math.min(1 + noCount * 0.08, 1.45);
    btnYes.style.transform = `scale(${scale})`;

    // স্ক্রিনের নিরাপদ জায়গায় 'না' বাটন সরিয়ে নেওয়া
    btnNo.style.position = 'fixed';
    const maxX = Math.max(20, window.innerWidth - btnNo.offsetWidth - 20);
    const maxY = Math.max(20, window.innerHeight - btnNo.offsetHeight - 20);
    const randX = Math.floor(Math.random() * maxX);
    const randY = Math.floor(Math.random() * maxY);
    btnNo.style.left = randX + 'px';
    btnNo.style.top = randY + 'px';
  }

  if (btnNo) {
    // মাউস নিলে বা মোবাইলে ট্যাপ করলেই পালিয়ে যাবে
    btnNo.addEventListener('mouseenter', moveNoButton);
    btnNo.addEventListener('touchstart', (e) => {
      e.preventDefault();
      moveNoButton();
    }, { passive: false });
    btnNo.addEventListener('click', (e) => {
      e.preventDefault();
      moveNoButton();
    });
  }

  if (btnYes) {
    btnYes.addEventListener('click', () => {
      // 'না' বাটন ও প্রশ্ন লুকিয়ে ফেলা
      if (btnNo) btnNo.style.display = 'none';
      quizBox.innerHTML = `<div style="font-size:1.25rem; font-weight:700; color:#ffd166;">জানতাম তো! আমিও তোমাকে অনেক ভালোবাসি ❤️🥰</div><div style="font-size:0.9rem; color:#ffd6e0; margin-top:4px;">এই নাও, নিচে তোমার স্পেশাল গিফট! 👇🎁</div>`;

      // গিফট বাটনটি সামনে আনা
      if (giftBtn) {
        giftBtn.style.display = '';
        giftBtn.style.animation = 'pulse 1.5s infinite';
      }
    });
  }
})();
