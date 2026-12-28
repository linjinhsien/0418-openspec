## 1. 統計函式

- [x] 1.1 新增 `computeStats` 的型別與 `total`、`sent`、`successRate`（total 為 0 時為 null，四捨五入）
- [x] 1.2 實作 `highestBySystem`（只計 `sent`，v 與 yds 分開，使用 `gradeUtils`）
- [x] 1.3 實作 `monthly`（舊到新排序，各制最高 `sent`，無 `sent` 不填值）
- [x] 1.4 `computeStats` 單元測試：涵蓋 spec 各 Scenario，含空列表、僅 attempt、雙制並存

## 2. 儀表板 UI

- [x] 2.1 新增儀表板元件，經 feature 介面唯讀取得記錄並呼叫 `computeStats`
- [x] 2.2 顯示總數、成功率、各制最高等級（無資料用佔位文字）
- [x] 2.3 顯示每月趨勢，各等級制分開呈現
- [x] 2.4 空狀態與前往新增記錄入口（無統計、成功率、趨勢）
- [x] 2.5 加入 app shell 路由／導覽

## 3. i18n 與驗證

- [x] 3.1 新增 zh-TW 與 en 字串，元件不寫死文字、不用 inline style
- [x] 3.2 元件測試：唯讀（不呼叫寫入／刪除）、空狀態、語言切換
- [x] 3.3 `openspec validate add-progress-dashboard`、`npm test`、`npm run lint`、`npm run build`
