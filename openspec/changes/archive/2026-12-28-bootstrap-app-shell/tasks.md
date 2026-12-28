## 1. 骨架設定檔

- [x] 1.1 建立 `package.json`、`tsconfig.json`（strict）、Vite 與 Vitest 設定、lint 設定、`index.html`
- [x] 1.2 設定 dev、build、typecheck、lint、test 指令

## 2. shared 模組

- [x] 2.1 建立 `shared/types`（共用型別）
- [x] 2.2 建立 `shared/gradeUtils`（唯一的等級驗證來源）
- [x] 2.3 建立 `shared/i18n`（zh-TW 字典與 `t()`）
- [x] 2.4 建立 `shared/repositories`（localStorage 實作與記憶體 fallback）

## 3. 空殼 App

- [x] 3.1 建立進入點與空殼 `App`，文字一律經 `t()`
- [x] 3.2 建立 CSS 檔，不使用 inline style

## 4. 測試

- [x] 4.1 為 `gradeUtils` 與 `i18n` 撰寫單元測試
- [x] 4.2 為 repositories（含 fallback）與 `App` smoke test 撰寫測試

## 5. 文件與忽略檔

- [x] 5.1 建立 README 與 `AGENTS.md`（規格來源：`openspec/specs/` 與進行中的 change）
- [x] 5.2 建立 `.gitignore`

## 6. 驗收

- [x] 6.1 執行 `openspec validate bootstrap-app-shell`，並確認 test、lint、build 全部通過
