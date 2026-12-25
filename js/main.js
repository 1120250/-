/* =========================================================
   第一組「蕉換未來」互動元件
   每個元件都會先檢查頁面上有沒有對應的區塊，沒有就跳過，
   所以所有頁面可以共用這一個檔案。
   ========================================================= */

/* ---------- 電影式展覽：捲動揭幕、封面視差、圖片詳情 ---------- */
var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var filmCover = document.querySelector('.film-cover');
var filmScenes = document.querySelectorAll('.film-page main > section:not(.film-cover)');

/* ---------- 展廳一：單幕輪播，一次只呈現一幕 ---------- */
var hall1Page = document.querySelector('.hall1-page');
if (hall1Page) {
  var hall1Scenes = Array.prototype.slice.call(hall1Page.querySelectorAll('.film-scene'));
  var hall1Index = 0;
  var hall1Changing = false;

  var curtain = document.createElement('div');
  curtain.className = 'film-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  var curtainLeft = document.createElement('span');
  var curtainRight = document.createElement('span');
  curtain.append(curtainLeft, curtainRight);

  var progress = document.createElement('nav');
  progress.className = 'film-stage-progress';
  progress.setAttribute('aria-label', '展廳幕次');
  progress.hidden = true;

  hall1Page.append(curtain, progress);

  function setHall1Hash(scene) {
    if (!scene.id) return;
    history.replaceState(null, '', '#' + scene.id);
  }

  function updateProgress() {
    progress.querySelectorAll('button').forEach(function (button, index) {
      if (index === hall1Index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }

  function showHall1Scene(index, options) {
    if (index < 0 || index >= hall1Scenes.length || hall1Changing) return;
    var settings = options || {};
    var current = hall1Scenes[hall1Index];
    var next = hall1Scenes[index];

    if (current === next) {
      next.hidden = false;
      next.classList.add('is-active');
      progress.hidden = false;
      updateProgress();
      if (settings.scroll !== false) next.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      setHall1Hash(next);
      return;
    }

    hall1Changing = true;
    progress.hidden = false;
    hall1Page.classList.add('is-changing');
    current.classList.remove('is-active');
    curtain.classList.add('is-closing');

    var delay = reducedMotion ? 0 : 720;
    window.setTimeout(function () {
      current.hidden = true;
      next.hidden = false;
      next.classList.add('is-active');
      hall1Index = index;
      updateProgress();
      curtain.classList.remove('is-closing');
      curtain.classList.add('is-opening');
      next.focus({ preventScroll: true });
      window.setTimeout(function () {
        hall1Page.classList.remove('is-changing');
        curtain.classList.remove('is-opening');
        hall1Changing = false;
      }, reducedMotion ? 0 : 620);
      if (settings.scroll !== false) next.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      setHall1Hash(next);
    }, delay);
  }

  hall1Scenes.forEach(function (scene, index) {
    scene.tabIndex = -1;

    var nav = document.createElement('div');
    nav.className = 'film-scene-nav';

    if (index > 0) {
      var prev = document.createElement('button');
      prev.type = 'button';
      prev.className = 'button film-scene-prev';
      prev.textContent = '上一幕';
      prev.addEventListener('click', function () { showHall1Scene(index - 1); });
      nav.appendChild(prev);
    } else {
      var cover = document.createElement('a');
      cover.className = 'button film-scene-prev';
      cover.href = 'index.html';
      cover.textContent = '回到首頁';
      nav.appendChild(cover);
    }

    if (index < hall1Scenes.length - 1) {
      var next = document.createElement('button');
      next.type = 'button';
      next.className = 'button film-scene-next';
      next.textContent = '下一幕';
      next.addEventListener('click', function () { showHall1Scene(index + 1); });
      nav.appendChild(next);
    }

    scene.appendChild(nav);

    var oldNext = scene.querySelector('a.button[href^="#scene"]');
    if (oldNext) oldNext.hidden = true;

    var progressButton = document.createElement('button');
    progressButton.type = 'button';
    progressButton.setAttribute('aria-label', '第 ' + (index + 1) + ' 幕');
    progressButton.textContent = String(index + 1).padStart(2, '0');
    progressButton.addEventListener('click', function () { showHall1Scene(index); });
    progress.appendChild(progressButton);
  });

  var startButton = hall1Page.querySelector('.film-cover a[href="#scene-leopard"]');
  if (startButton) {
    startButton.addEventListener('click', function (event) {
      event.preventDefault();
      showHall1Scene(0);
    });
  }

  var hashIndex = hall1Scenes.findIndex(function (scene) { return '#' + scene.id === location.hash; });
  if (hashIndex >= 0) {
    hall1Scenes.forEach(function (scene, index) { scene.hidden = index !== hashIndex; });
    hall1Scenes[hashIndex].classList.add('is-active');
    progress.hidden = false;
    hall1Index = hashIndex;
    updateProgress();
  } else {
    hall1Scenes.forEach(function (scene) { scene.hidden = true; });
  }

  document.addEventListener('keydown', function (event) {
    if (progress.hidden || hall1Changing) return;
    if (event.key === 'ArrowRight' || event.key === 'PageDown') {
      event.preventDefault();
      showHall1Scene(hall1Index + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      showHall1Scene(hall1Index - 1);
    }
  });

  var touchStartY = null;
  hall1Page.addEventListener('touchstart', function (event) {
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });
  hall1Page.addEventListener('touchend', function (event) {
    if (touchStartY === null || progress.hidden || hall1Changing) return;
    var distance = touchStartY - event.changedTouches[0].clientY;
    touchStartY = null;
    if (Math.abs(distance) < 55) return;
    showHall1Scene(hall1Index + (distance > 0 ? 1 : -1));
  }, { passive: true });
}

if (filmScenes.length && !reducedMotion && 'IntersectionObserver' in window) {
  var sceneObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      sceneObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  filmScenes.forEach(function (scene) {
    Array.prototype.forEach.call(scene.children, function (item) {
      item.classList.add('film-reveal');
      sceneObserver.observe(item);
    });
  });
}

if (filmCover && !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  var coverImage = filmCover.querySelector('.hero-image img');
  var pointerFrame = 0;
  var scrollFrame = 0;

  if (coverImage) {
    filmCover.addEventListener('pointermove', function (event) {
      var bounds = filmCover.getBoundingClientRect();
      var x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
      var y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 6;
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      pointerFrame = window.requestAnimationFrame(function () {
        coverImage.style.setProperty('--film-pointer-x', x.toFixed(1) + 'px');
        coverImage.style.setProperty('--film-pointer-y', y.toFixed(1) + 'px');
      });
    });

    filmCover.addEventListener('pointerleave', function () {
      coverImage.style.removeProperty('--film-pointer-x');
      coverImage.style.removeProperty('--film-pointer-y');
    });

    window.addEventListener('scroll', function () {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(function () {
        coverImage.style.setProperty('--film-parallax-y', Math.min(window.scrollY * 0.035, 18).toFixed(1) + 'px');
        scrollFrame = 0;
      });
    }, { passive: true });
  }
}

var imageDialogImages = document.querySelectorAll('.film-page main img');
if (imageDialogImages.length && document.createElement('dialog').showModal) {
  var imageDialog = document.createElement('dialog');
  imageDialog.className = 'image-dialog';
  imageDialog.setAttribute('aria-labelledby', 'image-dialog-title');
  var imageDialogTitle = document.createElement('h2');
  imageDialogTitle.id = 'image-dialog-title';
  var imageDialogClose = document.createElement('button');
  imageDialogClose.type = 'button';
  imageDialogClose.className = 'image-dialog-close';
  imageDialogClose.textContent = '關閉';
  var imageDialogImage = document.createElement('img');
  var imageDialogCaption = document.createElement('p');
  imageDialog.append(imageDialogTitle, imageDialogClose, imageDialogImage, imageDialogCaption);
  document.body.appendChild(imageDialog);

  function closeImageDialog() {
    imageDialog.close();
  }

  function showImageDetails(image) {
    var figure = image.closest('figure');
    var caption = figure && figure.querySelector('figcaption');
    imageDialogTitle.textContent = image.alt || '展覽圖片';
    imageDialogImage.src = image.currentSrc || image.src;
    imageDialogImage.alt = image.alt;
    imageDialogCaption.textContent = caption ? caption.textContent : image.alt;
    imageDialog.showModal();
  }

  imageDialogClose.addEventListener('click', closeImageDialog);
  imageDialog.addEventListener('click', function (event) {
    if (event.target === imageDialog) closeImageDialog();
  });

  imageDialogImages.forEach(function (image) {
    if (image.closest('a, button, summary, [data-no-image-dialog]')) return;
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-haspopup', 'dialog');
    image.setAttribute('aria-label', '檢視圖片：' + image.alt);
    image.addEventListener('click', function () { showImageDetails(image); });
    image.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      showImageDetails(image);
    });
  });
}

/* ---------- 1. 翻牌卡（展廳一）---------- */
document.querySelectorAll('.flip').forEach(function (card) {
  card.addEventListener('click', function () {
    var flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
  });
});

/* ---------- 2. 示意地圖（展廳一）---------- */
var mapInfo = document.getElementById('map-info');
document.querySelectorAll('.map-point').forEach(function (pt) {
  function show() { if (mapInfo) mapInfo.innerHTML = '<strong>' + pt.dataset.name + '</strong><br>' + pt.dataset.desc; }
  pt.addEventListener('click', show);
  pt.addEventListener('focus', show);
  pt.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
});

/* ---------- 3. 變身步驟（展廳二）---------- */
var stepper = document.querySelector('.stepper');
if (stepper) {
  var panels = stepper.querySelectorAll('.step-panel');
  var dotsBox = stepper.querySelector('.stepper-dots');
  var prev = stepper.querySelector('[data-step="prev"]');
  var next = stepper.querySelector('[data-step="next"]');
  var current = 0;
  var firstRow = document.createElement('div');
  var secondRow = document.createElement('div');
  firstRow.className = 'stepper-dots-row';
  secondRow.className = 'stepper-dots-row';
  panels.forEach(function (panel, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = i + 1;
    b.setAttribute('aria-label', '第 ' + (i + 1) + ' 步：' + panel.querySelector('h3').textContent);
    b.addEventListener('click', function () { go(i); });
    (i < 13 ? firstRow : secondRow).appendChild(b);
  });
  dotsBox.appendChild(firstRow);
  dotsBox.appendChild(secondRow);
  function go(i) {
    current = i;
    panels.forEach(function (p, j) { p.hidden = j !== i; });
    dotsBox.querySelectorAll('button').forEach(function (b, j) {
      if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    prev.disabled = i === 0;
    next.disabled = i === panels.length - 1;
  }
  prev.addEventListener('click', function () { go(current - 1); });
  next.addEventListener('click', function () { go(current + 1); });
  go(0);
}

/* ---------- 4. 雙循環圖（展廳三）---------- */
var loop = document.querySelector('.loop');
if (loop) {
  var nodes = loop.querySelectorAll('.loop-node');
  var detail = document.getElementById('loop-detail');
  nodes.forEach(function (node, i) {
    /* 把節點平均排在圓周上，從正上方開始順時針 */
    var angle = (i / nodes.length) * 2 * Math.PI - Math.PI / 2;
    node.style.left = (50 + 38 * Math.cos(angle)) + '%';
    node.style.top = (50 + 38 * Math.sin(angle)) + '%';
    node.addEventListener('click', function () {
      nodes.forEach(function (n) { n.setAttribute('aria-pressed', 'false'); });
      node.setAttribute('aria-pressed', 'true');
      detail.innerHTML = '<h3>' + (i + 1) + '. ' + node.dataset.title + '</h3><p>' + node.dataset.detail + '</p>' +
        '<p class="note">下一站 → ' + nodes[(i + 1) % nodes.length].dataset.title + '</p>';
    });
  });
}

/* ---------- 5. 低碳里程計算機（展廳三）---------- */
/* 係數單位：公克 CO2e／每人每公里。機車、汽車為教學估算值。 */
var FACTORS = [
  { mode: '臺鐵自強號', g: 36 },
  { mode: '臺鐵莒光號', g: 50 },
  { mode: '臺鐵區間車', g: 55 },
  { mode: '機車（估算）', g: 78 },
  { mode: '汽車單人（估算）', g: 150 },
  { mode: '自行車', g: 0 },
  { mode: '步行', g: 0 }
];
var calcForm = document.getElementById('calc');
if (calcForm) {
  var kmInput = document.getElementById('km');
  var modeSelect = document.getElementById('mode');
  var bars = document.getElementById('bars');
  var result = document.getElementById('calc-result');
  FACTORS.forEach(function (f, i) {
    var opt = document.createElement('option');
    opt.value = i; opt.textContent = f.mode;
    modeSelect.appendChild(opt);
  });
  modeSelect.value = 2;
  function fmt(g) { return g >= 1000 ? (g / 1000).toFixed(2) + ' kg' : Math.round(g) + ' g'; }
  function update() {
    var km = Math.max(0, parseFloat(kmInput.value) || 0);
    var sel = parseInt(modeSelect.value, 10);
    var max = Math.max.apply(null, FACTORS.map(function (f) { return f.g; })) * km || 1;
    bars.innerHTML = '';
    FACTORS.forEach(function (f, i) {
      var total = f.g * km;
      var row = document.createElement('div');
      row.className = 'bar-row' + (i === sel ? ' is-selected' : '');
      row.innerHTML = '<span>' + f.mode + '</span><div class="bar"><span style="width:' + (total / max * 100) + '%"></span></div><span>' + fmt(total) + '</span>';
      bars.appendChild(row);
    });
    var mine = FACTORS[sel].g * km;
    var car = 150 * km;
    var saved = car - mine;
    result.innerHTML = '單程 ' + km + ' 公里搭乘「' + FACTORS[sel].mode + '」約排放 <strong>' + fmt(mine) + '</strong> CO2e' +
      (saved > 0 ? '，比單人開車少約 <strong>' + fmt(saved) + '</strong>。' : '。');
  }
  kmInput.addEventListener('input', update);
  modeSelect.addEventListener('change', update);
  update();
}

/* ---------- 6. 個人永續承諾（僅存於目前瀏覽器）---------- */
var pledgeForm = document.getElementById('pledge-form');
var wall = document.getElementById('wall');
var pledgeMessage = document.getElementById('pledge-msg');
var clearPledgeButton = document.getElementById('clear-pledge');
if (pledgeForm && wall && pledgeMessage && clearPledgeButton) {
  var PLEDGE_STORAGE_KEY = 'jiao-huan-future-personal-pledge';

  function setPledgeMessage(message) {
    pledgeMessage.textContent = message;
  }

  function renderPersonalPledge(savedPledge, savedAt) {
    while (wall.firstChild) wall.removeChild(wall.firstChild);
    clearPledgeButton.disabled = savedPledge.length === 0;

    if (savedPledge.length === 0) {
      var item = document.createElement('li');
      item.textContent = '你還沒有儲存承諾。勾選一項以上行動，儲存後就會顯示在這裡。';
      wall.appendChild(item);
      return;
    }

    savedPledge.forEach(function (pledge) {
      var item = document.createElement('li');
      var label = document.createElement('b');
      label.textContent = '只儲存在這個瀏覽器';
      item.appendChild(label);
      item.appendChild(document.createTextNode(pledge));
      if (savedAt) {
        var time = document.createElement('small');
        time.textContent = '儲存時間：' + new Date(savedAt).toLocaleString('zh-TW');
        item.appendChild(time);
      }
      wall.appendChild(item);
    });
  }

  var savedPledges = [];
  var savedAt = null;
  try {
    var storedValue = window.localStorage.getItem(PLEDGE_STORAGE_KEY);
    if (storedValue) {
      var parsedValue = JSON.parse(storedValue);
      if (parsedValue && typeof parsedValue.savedAt === 'string') savedAt = parsedValue.savedAt;
      if (parsedValue && Array.isArray(parsedValue.pledges)) {
        savedPledges = parsedValue.pledges.filter(function (pledge) {
          return typeof pledge === 'string';
        });
      } else if (parsedValue && typeof parsedValue.pledge === 'string') {
        savedPledges = [parsedValue.pledge];
      }
    }
    pledgeForm.querySelectorAll('input[name="pledge"]').forEach(function (choice) {
      choice.checked = savedPledges.indexOf(choice.value) !== -1;
    });
    renderPersonalPledge(savedPledges, savedAt);
  } catch (error) {
    console.error('讀取本機承諾失敗：', error);
    savedPledges = [];
    savedAt = null;
    renderPersonalPledge(savedPledges, savedAt);
    setPledgeMessage('此瀏覽器目前無法使用本機儲存，承諾不會被保存。');
  }

  pledgeForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var selectedChoices = Array.prototype.filter.call(
      pledgeForm.querySelectorAll('input[name="pledge"]:checked'),
      function (choice) { return choice.checked; }
    );
    if (selectedChoices.length === 0) {
      setPledgeMessage('請至少勾選一項行動喔！');
      return;
    }
    savedPledges = selectedChoices.map(function (choice) { return choice.value; });
    savedAt = new Date().toISOString();
    try {
      window.localStorage.setItem(PLEDGE_STORAGE_KEY, JSON.stringify({
        pledges: savedPledges,
        savedAt: savedAt
      }));
      renderPersonalPledge(savedPledges, savedAt);
      setPledgeMessage('已儲存在這個瀏覽器，其他訪客看不到。');
    } catch (error) {
      console.error('儲存本機承諾失敗：', error);
      setPledgeMessage('無法儲存承諾，請檢查瀏覽器的網站資料設定。');
    }
  });

  clearPledgeButton.addEventListener('click', function () {
    try {
      window.localStorage.removeItem(PLEDGE_STORAGE_KEY);
      savedPledges = [];
      savedAt = null;
      pledgeForm.reset();
      renderPersonalPledge(savedPledges, savedAt);
      setPledgeMessage('已清除這個瀏覽器中的承諾。');
    } catch (error) {
      console.error('清除本機承諾失敗：', error);
      setPledgeMessage('無法清除承諾，請檢查瀏覽器的網站資料設定。');
    }
  });
}

/* ---------- 7. 蕉纖維步驟連連看（展廳二）---------- */
var matchingGame = document.querySelector('.matching-game');
if (matchingGame) {
  var matchingButtons = matchingGame.querySelectorAll('[data-match-id]');
  var matchingStatus = matchingGame.querySelector('[data-matching-status]');
  var matchingReset = matchingGame.querySelector('[data-matching-reset]');
  var matchingSteps = matchingGame.querySelectorAll('[data-match-side="step"]');
  var matchingClues = matchingGame.querySelectorAll('[data-match-side="clue"]');

  if (matchingButtons.length && matchingStatus && matchingReset &&
      matchingSteps.length && matchingSteps.length === matchingClues.length) {
    var matchingSelected = { step: null, clue: null };
    var matchingCount = 0;
    var matchingTimer = null;
    var matchingTotal = matchingSteps.length;

    function clearMatchingSelection(button) {
      if (!button) return;
      button.classList.remove('is-selected', 'is-wrong');
      button.setAttribute('aria-pressed', 'false');
    }

    function resetMatchingGame() {
      if (matchingTimer) {
        window.clearTimeout(matchingTimer);
        matchingTimer = null;
      }
      matchingButtons.forEach(function (button) {
        button.disabled = false;
        clearMatchingSelection(button);
        button.classList.remove('is-matched');
      });
      matchingSelected.step = null;
      matchingSelected.clue = null;
      matchingCount = 0;
      matchingStatus.textContent = '完成配對：0 / ' + matchingTotal;
    }

    matchingButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        if (matchingTimer || button.disabled) return;

        var side = button.getAttribute('data-match-side');
        if (side !== 'step' && side !== 'clue') return;

        if (matchingSelected[side] === button) {
          clearMatchingSelection(button);
          matchingSelected[side] = null;
        } else {
          clearMatchingSelection(matchingSelected[side]);
          matchingSelected[side] = button;
          button.classList.add('is-selected');
          button.setAttribute('aria-pressed', 'true');
        }

        if (!matchingSelected.step || !matchingSelected.clue) return;

        var selectedStep = matchingSelected.step;
        var selectedClue = matchingSelected.clue;
        if (selectedStep.getAttribute('data-match-id') === selectedClue.getAttribute('data-match-id')) {
          [selectedStep, selectedClue].forEach(function (matchedButton) {
            matchedButton.classList.remove('is-selected');
            matchedButton.classList.add('is-matched');
            matchedButton.disabled = true;
          });
          matchingCount += 1;
          matchingStatus.textContent = matchingCount === matchingTotal
            ? '太棒了！四組配對都完成了。'
            : '答對了！完成配對：' + matchingCount + ' / ' + matchingTotal;
          matchingSelected.step = null;
          matchingSelected.clue = null;
          return;
        }

        selectedStep.classList.add('is-wrong');
        selectedClue.classList.add('is-wrong');
        matchingStatus.textContent = '這組不太對，再試一次。';
        matchingTimer = window.setTimeout(function () {
          clearMatchingSelection(selectedStep);
          clearMatchingSelection(selectedClue);
          matchingSelected.step = null;
          matchingSelected.clue = null;
          matchingTimer = null;
          matchingStatus.textContent = '完成配對：' + matchingCount + ' / ' + matchingTotal;
        }, 800);
      });
    });

    matchingReset.addEventListener('click', resetMatchingGame);
  }
}
