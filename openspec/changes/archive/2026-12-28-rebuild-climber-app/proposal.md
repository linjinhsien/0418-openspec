## Why

原 0418 Climber App 累積了不必要的複雜度，難以維護與擴充。本 change 從頭乾淨重做，以明確的規格驅動實作，讓攀岩者能快速記錄攀登並檢視進步。

## What Changes

- 以 React + Vite + TypeScript（strict）重新建立應用程式，不沿用舊程式碼。
- 資料存取透過 repository 抽象，預設實作為 localStorage，日後可替換而不影響 UI。
- 不使用任何 API key；地點僅以文字儲存，並提供 Google Maps 查詢連結。
- 支援 zh-TW 與 en 兩種介面語言。
- 以 Vitest 建立單元測試。
- 新增攀登記錄（climb-logging）、進度儀表板（progress-dashboard）、路線建議（route-suggestions，本地規則引擎＋AI provider 介面 fallback）與個人檔案（climber-profile）四項功能。

## Capabilities

### New Capabilities

- `climb-logging`: 新增、列表、刪除攀登記錄；欄位含路線名、等級（V-scale 與 YDS）、日期、地點、結果（sent / attempt）、備註；含必填驗證與日期排序。
- `progress-dashboard`: 依攀登記錄呈現總數、成功率、最高等級、等級趨勢與空狀態。
- `route-suggestions`: 依最高等級與偏好風格以本地規則引擎產生至少 3 條建議，保留 AI provider 介面，失敗時 fallback 到本地引擎，建議不保存。
- `climber-profile`: 顯示名稱、偏好等級制與風格、zh-TW/en 語言切換，保存於 localStorage。

### Modified Capabilities

無（`openspec/specs/` 目前沒有既有 capability）。

## Impact

- 全新程式碼庫：`package.json`、Vite/TS 設定、`src/`（元件、repository、i18n、測試）。
- 依賴：react、react-dom、vite、typescript、vitest，無外部服務。
- 資料：瀏覽器 localStorage；不做舊資料遷移。
- 不在範圍：後端 API、帳號登入、地圖嵌入或地理編碼、雲端同步、記錄編輯功能。
