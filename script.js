// ========== Utility ==========
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(id);
  if (page) page.classList.add('active');
}

function hide(el) {
  if (el) el.classList.add('hidden');
}

function show(el) {
  if (el) el.classList.remove('hidden');
}

// ========== PAGE 1: Name Check ==========
const nameInput = document.getElementById('nameInput');
const checkNameBtn = document.getElementById('checkNameBtn');
const errorMsg = document.getElementById('errorMsg');
const introGif = document.getElementById('introGif');

checkNameBtn.addEventListener('click', () => {
  const name = nameInput.value.trim().toLowerCase();
  if (name === 'rakshya') {
    hide(errorMsg);
    show(introGif);
    setTimeout(() => {
      showPage('page2');
    }, 850);
  } else {
    show(errorMsg);
    hide(introGif);
  }
});

nameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') checkNameBtn.click();
});

// ========== Improved Dodging No Button ==========
function makeNoButtonDodge(noBtnId, areaId, yesBtnId) {
  const noBtn = document.getElementById(noBtnId);
  const area = document.getElementById(areaId);
  const yesBtn = document.getElementById(yesBtnId);

  if (!noBtn || !area) return;

  positionNoButton(noBtn, area, yesBtn, true);

  const moveHandler = () => {
    positionNoButton(noBtn, area, yesBtn, false);
  };

  noBtn.addEventListener('mouseenter', moveHandler);
  noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveHandler();
  }, { passive: false });

  area.addEventListener('mousemove', (e) => {
    const rect = noBtn.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const distX = Math.abs(mouseX - (rect.left + rect.width / 2));
    const distY = Math.abs(mouseY - (rect.top + rect.height / 2));

    if (distX < 80 && distY < 50) {
      positionNoButton(noBtn, area, yesBtn, false);
    }
  });
}

function positionNoButton(noBtn, area, yesBtn, isInitial = false) {
  const areaRect = area.getBoundingClientRect();
  const btnWidth = noBtn.offsetWidth || 100;
  const btnHeight = noBtn.offsetHeight || 45;

  const padding = 8;
  const maxX = area.clientWidth - btnWidth - padding;
  const maxY = area.clientHeight - btnHeight - padding;

  let newX, newY;
  let attempts = 0;
  const yesRect = yesBtn ? yesBtn.getBoundingClientRect() : null;
  const areaLeft = areaRect.left;

  do {
    newX = Math.random() * maxX;
    newY = Math.random() * maxY;
    attempts++;

    if (yesRect) {
      const yesLeftInArea = yesRect.left - areaLeft;
      const yesRightInArea = yesLeftInArea + yesRect.width;
      const yesTopInArea = yesRect.top - areaRect.top;
      const yesBottomInArea = yesTopInArea + yesRect.height;

      const noLeft = newX;
      const noRight = newX + btnWidth;
      const noTop = newY;
      const noBottom = newY + btnHeight;

      const overlapX = noLeft < yesRightInArea + 20 && noRight > yesLeftInArea - 20;
      const overlapY = noTop < yesBottomInArea + 10 && noBottom > yesTopInArea - 10;

      if (overlapX && overlapY && attempts < 15) {
        continue;
      }
    }
    break;
  } while (attempts < 15);

  noBtn.style.position = 'absolute';
  noBtn.style.left = `${Math.max(padding, newX)}px`;
  noBtn.style.top = `${Math.max(padding, newY)}px`;
  noBtn.style.right = 'auto';
  noBtn.style.bottom = 'auto';
}

// Apply dodging
makeNoButtonDodge('noBtn2', 'btnArea2', 'yesBtn2');
makeNoButtonDodge('noBtn3', 'btnArea3', 'yesBtn3');
makeNoButtonDodge('noBtn4', 'btnArea4', 'yesBtn4');
makeNoButtonDodge('noBtn5', 'btnArea5', 'yesBtn5');

// ========== PAGE 2 ==========
document.getElementById('yesBtn2').addEventListener('click', () => {
  document.getElementById('btnArea2').classList.add('hidden');
  show(document.getElementById('page2Result'));
});

// ========== PAGE 3 ==========
document.getElementById('yesBtn3').addEventListener('click', () => {
  document.getElementById('btnArea3').classList.add('hidden');
  show(document.getElementById('page3Result'));
});

// ========== PAGE 4 ==========
document.getElementById('yesBtn4').addEventListener('click', () => {
  document.getElementById('btnArea4').classList.add('hidden');
  show(document.getElementById('page4Result'));
});

// ========== PAGE 5 ==========
document.getElementById('yesBtn5').addEventListener('click', () => {
  showPage('finalPage');
  startFinalReveal();
});

// ========== Next buttons ==========
document.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-go');
    if (target) showPage(target);
  });
});

// ========== FINAL REVEAL ==========
function startFinalReveal() {
  const img = document.getElementById('husbandImg');
  const sound1 = document.getElementById('sound1');
  const sound2 = document.getElementById('sound2');

  sound1.volume = 0.7;
  sound1.play().catch(() => {
    console.log('Autoplay blocked');
  });

  setTimeout(() => {
    img.classList.add('show');
  }, 250);

  setTimeout(() => {
    img.classList.add('clear');
    sound1.pause();
    sound2.volume = 0.65;
    sound2.play().catch(() => {});
  }, 2300);
}

// Clicking No just moves it again
document.querySelectorAll('.no-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const area = btn.closest('.btn-area');
    const yesBtn = area ? area.querySelector('.yes-btn') : null;
    if (area) {
      positionNoButton(btn, area, yesBtn, false);
    }
  });
});