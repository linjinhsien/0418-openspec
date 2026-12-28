## Why

專案目前是空的（無原始碼、無 specs、無已封存的 change）。後續的功能開發需要共同的基礎：專案骨架、建置與測試工具鏈、基本目錄結構與開發慣例。若沒有這層基礎建設，各功能的 change 會各自決定骨架，造成重複工作與不一致。

本 change 只建立這個共同基礎（bootstrap），不交付任何使用者可見的功能。

## What Changes

- 建立應用程式骨架：React 18、Vite、TypeScript strict、Vitest，含進入點、目錄結構與設定檔。
- 建立 `shared` 模組：`gradeUtils`、`i18n`、`types`、`repositories`。
- 建立空殼 `App`（無業務畫面）與基本樣式。
- 建立建置、執行、型別檢查與 lint 的基本指令，以及一個可通過的 smoke test。
- 建立 `AGENTS.md`（規格來源為 `openspec/specs/` 與進行中的 change）、README 與 `.gitignore`。
- 無 capability：不新增或修改任何 spec，不引入業務邏輯。

## Capabilities

### New Capabilities

無。本 change 是純基礎建設，不新增也不修改任何 capability，因此不會產生 `specs/` 下的 delta spec。

### Modified Capabilities

無。

## Impact

- 新增檔案：專案設定、原始碼目錄骨架、測試設定、文件。
- 既有程式碼：無（repo 目前沒有任何 commit）。
- 相依套件：僅限建置、測試與 lint 所需的開發工具與執行期最小集合。
- 對後續 change：提供統一的起點，後續功能 change 可直接在此骨架上新增。

## Out of Scope

以下四項功能明確不在本 change 範圍內，將各自以獨立的 change 提出：

- `climb-logging`（攀登記錄）
- `climber-profile`（個人檔案）
- `progress-dashboard`（進度儀表板）
- `route-suggestions`（路線建議）

另外不包含：部署與 CI/CD 流程、正式環境設定、任何業務資料模型。
