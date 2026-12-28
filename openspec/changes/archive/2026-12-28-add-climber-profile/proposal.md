## Why

使用者需要保存個人偏好（顯示名稱、等級制、攀登風格、語言），讓記錄表單預設值與介面語言符合個人習慣。目前應用沒有個人資料功能。

## What Changes

- 新增個人資料頁：編輯顯示名稱、偏好等級制（`v` / `yds`，預設 `v`）、偏好風格（可不選）與語言（`zh-TW` / `en`）。
- 個人資料以單一 JSON 物件存於 `localStorage`，儲存前驗證，毀損或欄位缺漏時回到預設值。
- 語言儲存後即時切換，不需重新載入頁面。
- 偏好等級制作為新增記錄表單的預設等級制。

## Capabilities

### New Capabilities

- `climber-profile`: 顯示名稱、偏好等級制、偏好風格、語言切換、本機保存、預設值與儲存前驗證。

### Modified Capabilities

無。

## Impact

- 新增 `src/features/profile`（型別、驗證、repository、頁面）。
- 等級制值驗證沿用 `gradeUtils`；語言切換透過 `src/shared` 的 i18n。
- 不修改既有 climb-logging 規格；表單預設值由 profile feature 提供的介面讀取。

## Out of Scope

- progress-dashboard（進度儀表板）：留待後續 change。
- route-suggestions（路線建議）：留待後續 change。
- 後端同步、多使用者帳號、頭像上傳。
