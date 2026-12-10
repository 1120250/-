# 蕉換未來：點燃石虎棲地與農業的共生革命

數位人文地方策展專題實作｜第一組　蕭宇庭、王韋婷、王婕羽（中文四A）

網站網址：https://組長帳號.github.io/repo名稱/ 【待補：發布後貼上】

> 這個 repo 已經放好**可以直接上線的網站初稿**：三個展廳的文字、圖片和 5 個互動元件都能運作。
> 你們的任務是把頁面上的 **【待補】虛線框** 換成自己的訪談、照片與文字，並把標示「待確認」的圖片授權查清楚。

## 站圖與分工

```
index.html 首頁
├── hall1.html 展廳一 土地的呼吸（石虎 × 友善農作）
├── hall2.html 展廳二 綠色的重生（香蕉假莖變身術）
├── hall3.html 展廳三 永續的未來（雙循環 × 低碳計算 × 承諾牆）
├── about.html 關於本展（理念、觀眾、SDGs、團隊）
└── sources.html 參考資料與授權
```

| 檔名 | 頁面 | 負責人 | 已完成的互動元件 | 你要補的【待補】 |
|---|---|---|---|---|
| index.html | 首頁 | 蕭宇庭（組長） | 展廳入口卡片 | 實地照片＋一句話 |
| hall1.html | 展廳一 土地的呼吸 | 王韋婷 | 示意地圖（點選看說明）、翻牌卡、時間軸 | 農友的聲音（訪談 100–150 字＋照片） |
| hall2.html | 展廳二 綠色的重生 | 王婕羽 | 大數字卡、變身五步驟 | 第 5 步作品照、植物染查證、職人故事 |
| hall3.html | 展廳三 永續的未來 | 蕭宇庭 | 雙循環互動圖、低碳里程計算機、承諾牆 | 低碳路線實測距離與照片 |
| about.html | 關於本展 | 王婕羽 | — | 三人自我介紹、確認 SDG 12.8 |
| sources.html | 參考資料與授權 | 王韋婷 | — | 補文字來源連結、確認 4 張待確認圖片 |

> 分工是老師的建議，組內可以調整；調整後請改這張表，Copilot 會參考它。

## 待辦清單（建議開成 Issues）

- [ ] 首頁：放一張實地照片，刪除虛線框
- [ ] 展廳一：訪問友善農友，完成「農友的聲音」
- [ ] 展廳一：（選做）用 Google 我的地圖做真實地圖，取代示意地圖
- [ ] 展廳二：拍攝蕉織作品，放進「第 5 步」
- [ ] 展廳二：訪談工坊，改寫「植物染」段落（目前【待查證】）
- [ ] 展廳二：完成「職人故事」
- [ ] 展廳三：實際走一次低碳路線，補距離與照片
- [ ] 展廳三：（選做）把承諾牆換成 Google 表單，讓大家看得到彼此的承諾
- [ ] 關於本展：三人自我介紹
- [ ] 參考資料：補齊文字來源網址
- [ ] 參考資料：確認 banana-fiber-peeling、banana-fiber-hammering、banana-fiber、natural-dye-skeins 的授權與作者；查不到就換成自己拍的照片
- [ ] 全站：把文字改寫成自己的語氣，手機版檢查一次
- [ ] 發布 v1.0 Release（展覽開幕）

## 工作規則

1. 只修改自己負責的頁面；共用的 `css/style.css`、`js/main.js` 由組長修改（或先在群組說一聲）。
2. 開始工作前，先在原始檔控制按「同步變更」。
3. 圖片放在 `images/`，檔名用英文小寫加連字號（例如 `jiji-banana-farm-01.jpg`），每張 300 KB 以內。
4. 連結與圖片一律使用相對路徑，例如 `images/leopard-cat-specimen.jpg`，不要以 `/` 開頭。
5. 新增圖片時，同時把出處寫進 `sources.html`。
6. 重要的 Copilot 提示詞記在 `PROMPTS.md`。
7. 完成 Issue 時，在提交訊息最後加上 `closes #編號`。

## 互動元件怎麼改？

所有互動都寫在 `js/main.js`，每一段都有中文註解：

| 想改的東西 | 改哪裡 |
|---|---|
| 翻牌卡的文字 | `hall1.html` 裡的 `<button class="flip">` |
| 地圖上的點與說明 | `hall1.html` 裡 `<g class="map-point">` 的 `data-name`、`data-desc` |
| 變身步驟 | `hall2.html` 裡的 `<div class="step-panel">`，多加一個就多一步 |
| 雙循環節點 | `hall3.html` 裡 `<button class="loop-node">` 的 `data-title`、`data-detail` |
| 碳排係數 | `js/main.js` 裡的 `FACTORS` |
| 承諾選項 | `hall3.html` 裡的 `<input name="pledge">` |

**承諾牆共用設定（Google 試算表 + Apps Script）**

目前網站是靜態 GitHub Pages，承諾需透過 Apps Script 寫入同一份試算表，所有觀眾才會看到共用牆面：

1. 建立 Google 試算表，選「擴充功能 → Apps Script」。
2. 將下方程式貼入 `Code.gs` 並儲存。
3. 選「部署 → 新增部署作業 → 網頁應用程式」，執行身分選「我」，存取權選「任何人」，部署後複製結尾為 `/exec` 的網址。
4. 將網址填入 `js/main.js` 的 `PLEDGE_API_URL`，再發布網站。
5. 承諾與暱稱會公開顯示；暱稱可留空匿名。試算表保留完整資料，牆面顯示最新 100 筆；管理者可在試算表刪除不當內容。

```javascript
var SHEET_NAME = '承諾牆';
var ALLOWED_PLEDGES = [
  '我會優先購買友善石虎標章的農產品',
  '我會搭火車或騎單車到集集',
  '開車經過淺山道路時，我會放慢速度、注意動物',
  '我不會餵食或棄養流浪犬貓',
  '我會把這個展覽分享給一位朋友'
];

function doGet(e) {
  var callback = e && e.parameter ? e.parameter.callback : '';
  var payload;
  try {
    payload = { ok: true, pledges: readPledges_() };
  } catch (error) {
    console.error(error);
    payload = { ok: false, error: '讀取承諾牆失敗' };
  }

  var json = JSON.stringify(payload)
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
    .replace(/</g, '\\u003c');
  if (callback) {
    if (!/^[A-Za-z_$][0-9A-Za-z_$]{0,80}$/.test(callback)) {
      return ContentService.createTextOutput('Invalid callback');
    }
    return ContentService.createTextOutput(callback + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var params = e && e.parameter ? e.parameter : {};
  var id = String(params.id || '').trim();
  var name = String(params.name || '').trim().slice(0, 20) || '匿名的朋友';
  var pledge = String(params.pledge || '');
  if (!/^[A-Za-z0-9_-]{8,80}$/.test(id) || ALLOWED_PLEDGES.indexOf(pledge) === -1) {
    return jsonOutput_({ ok: false, error: '承諾資料無效' });
  }

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    try {
      var sheet = getPledgeSheet_();
      var lastRow = sheet.getLastRow();
      if (lastRow > 1) {
        var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
        if (ids.some(function (row) { return String(row[0]) === id; })) {
          return jsonOutput_({ ok: true });
        }
      }
      sheet.appendRow([id, name, pledge, new Date()]);
      return jsonOutput_({ ok: true });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    console.error(error);
    return jsonOutput_({ ok: false, error: '寫入承諾失敗' });
  }
}

function readPledges_() {
  var sheet = getPledgeSheet_();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];

  var firstRow = Math.max(2, lastRow - 99);
  return sheet.getRange(firstRow, 1, lastRow - firstRow + 1, 4)
    .getValues()
    .reverse()
    .map(function (row) {
      return {
        id: String(row[0]),
        name: String(row[1]),
        pledge: String(row[2])
      };
    });
}

function getPledgeSheet_() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('請從承諾牆試算表建立 Apps Script');

  var sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id', '暱稱', '承諾', '送出時間']);
  }
  return sheet;
}

function jsonOutput_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## 檔案說明

| 檔案或資料夾 | 用途 |
|---|---|
| `*.html` | 網站的各個頁面 |
| `css/style.css` | 所有頁面共用的外觀（配色在檔案開頭） |
| `js/main.js` | 所有互動元件 |
| `images/` | 圖片 |
| `PROMPTS.md` | AI 協作紀錄 |
| `.devcontainer/` | Codespaces 設定（預覽工具、Copilot、自動同步），請勿刪除 |
| `.github/copilot-instructions.md` | 給 Copilot 的共同規則，請勿刪除 |
| `.github/workflows/pages.yml` | 每次提交後自動發布網站，請勿刪除 |
| `.github/ISSUE_TEMPLATE/` | Bug 回報、頁面任務表單 |
