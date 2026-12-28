## Why

使用者有了攀登記錄與個人檔案後，還缺少「下一步該爬什麼」的參考。本輪提供依最高完成等級與偏好風格產生的路線建議。

## What Changes

- 新增 `route-suggestions` capability：建議輸入驗證、本地規則建議（至少 3 條）、provider 失敗時 fallback、建議不保存。
- 等級驗證只用 `gradeUtils`，建議不跨等級制。
- 所有文字走 i18n（zh-TW、en）。
- 更新 README 與 AGENTS.md 收尾。

## Capabilities

### New Capabilities

- `route-suggestions`: 輸入驗證、本地規則建議、provider fallback、不持久化。

### Modified Capabilities

無。

## Impact

- 新增 `features/route-suggestions`（provider 介面、本地規則 provider、`getSuggestions`、表單元件）與 i18n 字串。
- 不改動 climb-logging、climber-profile、progress-dashboard 的既有行為。
- 不新增任何儲存。
