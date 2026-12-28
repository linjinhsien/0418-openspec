## 1. 建議邏輯

- [x] 1.1 定義 `SuggestionInput`、`Suggestion`、`SuggestionProvider` 型別與輸入驗證（風格、等級與等級制相符，等級用 `gradeUtils`）
- [x] 1.2 實作 `shiftGrade(grade, offset)`（夾在等級制邊界）與 `LocalRuleProvider`（-1／0／+1 三條，含理由、決定性）
- [x] 1.3 實作 `getSuggestions`：驗證、依序嘗試 provider、失敗 fallback、全部失敗才回錯誤
- [x] 1.4 單元測試：涵蓋 spec 各 Scenario（有效輸入、等級制不符、未知風格、同制、決定性、V0／V17 邊界、主 provider 失敗改用備援、不寫入儲存）

## 2. UI

- [x] 2.1 新增建議表單元件（等級制、等級、風格），經 feature 介面呼叫 `getSuggestions`
- [x] 2.2 顯示建議清單（等級、風格、理由）與驗證錯誤；建議不保存
- [x] 2.3 加入 app shell 路由／導覽

## 3. i18n 與驗證

- [x] 3.1 新增 zh-TW 與 en 字串，元件不寫死文字、不用 inline style
- [x] 3.2 元件測試：驗證錯誤、建議顯示、語言切換、不寫入 localStorage
- [x] 3.3 更新 README 與 AGENTS.md（route-suggestions 說明）
- [x] 3.4 `openspec validate add-route-suggestions`、`npm test`、`npm run lint`、`npm run build`
