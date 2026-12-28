# AGENTS.md

## 技術棧

- TypeScript + Vite（前端 SPA）
- 測試：Vitest
- 檢查：tsc + grep（npm run lint）
- 規格：OpenSpec

## 目錄

```
src/
  features/   各功能模組（UI、狀態、data 存取）
  shared/     跨功能共用程式（含 gradeUtils、i18n）
openspec/
  changes/rebuild-climber-app/   規格來源
```

## 架構規則

1. UI 元件不得直接存取 data 層，需透過功能內的 service／hook。
2. `shared/` 不得 import 任何 `features/`。
3. 難度（grade）驗證只能使用 `gradeUtils`，不得另寫驗證邏輯。
4. 禁止 inline style，樣式一律放 CSS。
5. 所有顯示文字使用 i18n 的 `t()`，不寫死字串。

## 規格來源

- `openspec/changes/rebuild-climber-app` 是唯一規格來源。實作前先讀 proposal、design、specs、tasks。
- 變更後執行 `openspec validate rebuild-climber-app`。

## Kiro acct2 派工注意

- 使用帳號 acct2（設定在 `/home/hatch/kiro-accounts/acct2/.kiro`）。
- 派工時明確指定檔案範圍與驗收指令，避免子 agent 越界修改。
- 非互動執行時不會有人回答問題，需在任務中寫清楚假設。
- 完成前跑 `npm run lint`、`npm test`，並清除暫存檔。
