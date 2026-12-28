# AGENTS.md

## 技術棧

- React 18、Vite、TypeScript（strict）、Vitest

## 目錄

- `src/shared`：共用程式碼（UI 元件、工具、i18n 等）
- `src/climbs`：攀爬記錄功能
- `src/profile`：個人資料功能
- `src/dashboard`：進度儀表板功能
- `src/suggestions`：路線建議功能
- `openspec`：規格與 change（`openspec/specs/`、`openspec/changes/`）

## 架構規則

- UI 元件不得直接存取 data 層，需透過 feature 提供的介面。
- `src/shared` 不得 import `features`。
- 攀岩難度（grade）驗證只用 `gradeUtils`，不要自行寫判斷。
- 禁止 inline style（`style=`），`npm run lint` 會檢查。
- 使用者看得到的文字一律用 i18n 的 `t()`，不要寫死字串。

## 規格來源

- 以 `openspec/specs/` 加上進行中的 change（`openspec/changes/<name>/`）為準。
- 不要寫死已 archive 的路徑（如 `openspec/changes/archive/...`），archive 後路徑會變。

## 一輪一個 change 流程

1. `openspec validate <change>` 確認規格有效
2. 依 tasks 實作
3. `npm test`、`npm run lint`、`npm run build` 全部通過
4. archive 該 change
5. commit

一輪只處理一個 change，順序：bootstrap-app-shell → add-climb-logging → add-climber-profile → add-progress-dashboard → add-route-suggestions。

## Kiro acct2 派工注意

- 派給子 agent 時，prompt 要寫明允許修改的檔案範圍，並要求不要動其他檔。
- 設定與 steering 位於 acct2 的 `.kiro/`（`/home/hatch/kiro-accounts/acct2/.kiro/`）與工作區 `.kiro/`，未被要求時不要修改。
- 非互動執行時無人可確認：自行採用最合理的解讀並在回報中說明假設。
- 完成後移除自己建立的暫存檔，並回報實際跑過的驗證指令。
