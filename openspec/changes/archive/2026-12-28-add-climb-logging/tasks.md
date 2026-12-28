## 1. 規格與文案

- [x] 1.1 確認 `specs/climb-logging/spec.md` delta 含 8 個 Requirement
- [x] 1.2 擴充 i18n keys（表單、列表、刪除確認）

## 2. 實作

- [x] 2.1 實作 climbsService 純函式：validate、sort、mapsUrl、create（grade 驗證用 gradeUtils）
- [x] 2.2 實作 repository 介面，UI 不直接存取 localStorage
- [x] 2.3 App 新增記錄表單（預設等級制暫用 profile 偏好，無則 V-scale）
- [x] 2.4 App 新增記錄列表與地圖連結
- [x] 2.5 App 新增刪除與確認 UI
- [x] 2.6 補 CSS（不使用 inline style）

## 3. 測試與驗證

- [x] 3.1 撰寫 climbsService 與 UI 測試，涵蓋各 Scenario
- [x] 3.2 執行 `openspec validate add-climb-logging`
- [x] 3.3 執行 `npm test`、`npm run lint`、`npm run build`
