## Why

使用者記錄攀登後需要一眼看出進步情形。目前只有記錄清單，沒有總數、成功率與等級趨勢。

## What Changes

- 新增 `progress-dashboard` capability：總攀登數、成功率、各等級制最高完成等級、每月等級趨勢、空狀態。
- 儀表板唯讀，只透過 climb-logging 的 repository 介面讀取記錄。
- 所有文字走 i18n（zh-TW、en）。
- 本輪不含 route-suggestions。

## Capabilities

### New Capabilities

- `progress-dashboard`: 由 climb-logging 記錄即時推導的統計與趨勢。

### Modified Capabilities

無。

## Impact

- 新增 `features/progress-dashboard`（統計函式、儀表板元件）與 i18n 字串。
- 不改動 climb-logging、climber-profile 的既有行為。
