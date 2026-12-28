## Why

App shell 已完成，但使用者還不能記錄攀岩。本輪提供攀登記錄的新增、列表、排序與刪除，作為後續 profile、dashboard、suggestions 的資料基礎。

## What Changes

- 新增攀登記錄表單：路線名、等級制與等級、日期、地點文字、結果（sent / attempt）、選填備註。
- 新增記錄列表、排序與地點的地圖連結。
- 新增刪除記錄，刪除前需確認。
- 擴充 i18n keys 供上述 UI 使用。

## Capabilities

### New Capabilities

- `climb-logging`: 攀登記錄的建立、列表、排序、地圖連結與刪除。

### Modified Capabilities

無。

## Impact

- 程式：`src/` 下新增 climbsService 與 App 的表單／列表／刪除確認 UI，擴充 i18n 與 CSS，補測試。
- 規格：新增 `openspec/specs/climb-logging/`（archive 後）。
- 本輪僅撰寫文件，不寫程式。

## Out of Scope

以下不在本輪，留待後續 change：

- `climber-profile`
- `progress-dashboard`
- `route-suggestions`
