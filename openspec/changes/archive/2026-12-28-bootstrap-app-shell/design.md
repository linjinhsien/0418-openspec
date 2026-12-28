## Context

專案目前為空，後續四個功能 change（climb-logging、climber-profile、progress-dashboard、route-suggestions）需要共同基礎。本 change 只建立骨架與 `shared` 模組，不含業務邏輯。

## Goals

- 提供 React 18 + Vite + TypeScript strict + Vitest 的可運作工具鏈。
- 提供 `shared`：`gradeUtils`、`i18n`、`types`、`repositories`，供後續功能共用。
- 提供空殼 `App`、README、`AGENTS.md`、`.gitignore`。

## Non-Goals

- 不實作任何功能 change 的業務畫面或資料模型。
- 不處理部署、CI/CD、正式環境設定。
- 不新增 capability 或 spec。

## Decisions

1. **Repository 儲存**：以 repository 介面封裝資料存取，預設使用 `localStorage`；`localStorage` 不可用時退回記憶體實作（fallback），呼叫端不需感知差異。
2. **等級驗證**：`gradeUtils` 是唯一的攀岩等級驗證來源，其他模組不得自行驗證等級。
3. **i18n**：所有使用者可見文字透過 `t()` 取得，不在元件中寫死字串；預設語系為 zh-TW。
4. **樣式**：禁止 inline style，樣式一律放在 CSS 檔。
5. **機密**：不使用任何 API key，也不在程式碼或設定中放入機密。
6. **規格來源**：`AGENTS.md` 指定 `openspec/specs/` 與進行中的 change 為規格來源。

## Risks

- `localStorage` 容量或隱私模式限制：以記憶體 fallback 緩解，但資料不會跨工作階段保留。
- 骨架決策過早固定，影響後續功能：保持 `shared` 精簡，只放確定共用的內容。
- 禁止 inline style 與 i18n 規則僅靠慣例：以 lint 或測試輔助檢查。
