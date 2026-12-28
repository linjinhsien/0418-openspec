## Context

專案為 React 18、Vite、TypeScript（strict）、Vitest。架構規則：UI 不直接存取 data 層、`src/shared` 不得 import `features`、grade 驗證只用 `gradeUtils`、禁止 inline style、使用者可見文字一律用 `t()`。

## Goals

- 完成 `climb-logging` spec 的 8 個 Requirement。
- 把驗證、排序、地圖連結、建立邏輯放在可單測的純函式。

## Non-Goals

- 不做 climber-profile、progress-dashboard、route-suggestions。
- 不做 profile 設定 UI。
- 不做記錄編輯（spec 未要求）。

## Decisions

- **climbsService 純函式**：提供 `validate`、`sort`、`mapsUrl`、`create`，不碰 DOM 或儲存，方便以 Vitest 測試。
- **grade 驗證只用 `gradeUtils`**：climbsService 呼叫 gradeUtils，不自行寫等級判斷。
- **repository 存取**：UI 只透過 feature 提供的 repository 介面讀寫；UI 不直接碰 `localStorage`。
- **刪除需確認**：點刪除先顯示確認，確認後才呼叫 repository 刪除，取消則不變動。
- **i18n 擴充**：僅新增本輪用到的 keys，各語系同步。
- **表單預設等級制**：暫用 profile 偏好作預設值，若無則用 V-scale。本輪沒有 profile UI，偏好只讀取，不提供修改。

## Risks

- profile 偏好尚無來源，預設值可能永遠是 fallback。緩解：fallback 明確定為 V-scale，profile 輪再接上。
- 儲存內容損毀可能造成讀取失敗。緩解：讀取失敗時回傳空列表，不使 App 崩潰。
- 日期格式不一致可能造成排序錯誤。緩解：以 `YYYY-MM-DD` 字串比較並加測試。
