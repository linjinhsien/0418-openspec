## 1. 專案骨架

- [x] 1.1 建立 `package.json`：執行期相依只有 `react`、`react-dom`；開發相依為 `vite`、`typescript`、`vitest`、型別與 React 外掛；加入 `dev`、`build`、`test`、`lint` scripts
- [x] 1.2 建立 `vite.config.ts`（React 外掛、Vitest 設定）
- [x] 1.3 建立 `tsconfig.json`，開啟 `strict`
- [x] 1.4 建立 `index.html` 與 `src/main.tsx`
- [x] 1.5 建立 `src/App.tsx`，以元件 state 切換 climbs、dashboard、suggestions、profile 視圖（不使用路由套件）
- [x] 1.6 建立全域 CSS 檔，樣式一律放 CSS 檔，不使用 inline styles
- [x] 1.7 `lint` script：`tsc --noEmit` 加 grep 檢查禁用 inline `style=` 與 shared 反向 import feature

## 2. shared

- [x] 2.1 實作 `shared/gradeUtils` 的 V0–V17 與 YDS 5.6–5.15d 有序清單（YDS 以清單索引排序）
- [x] 2.2 實作 `isValidGrade`、`compareGrades`、`maxGrade`、`shiftGrade`（夾在合法範圍內）；跨等級制呼叫視為錯誤
- [x] 2.3 實作 i18n：`zh-TW` 與 `en` 兩份型別相同的字典、`t(key)` 與語言 Context，缺 key 時編譯失敗
- [x] 2.4 定義 `ClimbRepository` 與 `ProfileRepository` 介面（不暴露 key 或序列化字串）
- [x] 2.5 實作 `localStorage` repository：各自獨立 key；以 try/catch 與型別檢查處理毀損 JSON 與格式不符，回傳空列表或預設值
- [x] 2.6 實作 `localStorage` 不可用時退回記憶體實作，並提供「設定無法保存」狀態給 UI
- [x] 2.7 個人資料逐欄補預設值，無效列舉值退回預設

## 3. climbs（climb-logging）

- [x] 3.1 定義 Climb 型別與新增前驗證（等級須通過 `isValidGrade`）；驗證失敗不呼叫 repository
- [x] 3.2 實作排序純函式：日期降冪、同日以建立時間降冪
- [x] 3.3 實作 Google Maps 查詢連結產生函式（不嵌入地圖）
- [x] 3.4 實作 climbs hook/service，UI 只透過它存取 repository
- [x] 3.5 實作記錄表單、列表與刪除 UI，所有文字取自 i18n 字典
- [x] 3.6 依 `climb-logging` spec 的每個 Scenario 撰寫 Vitest 測試

## 4. dashboard（progress-dashboard）

- [x] 4.1 實作統計純函式：總數、成功率、最高完成等級（用 `maxGrade`，依個人資料等級制）、月趨勢
- [x] 4.2 處理無記錄的空狀態
- [x] 4.3 實作儀表板 UI 與對應 hook
- [x] 4.4 依 `progress-dashboard` spec 的每個 Scenario 撰寫 Vitest 測試

## 5. suggestions（route-suggestions）

- [x] 5.1 定義 `SuggestionProvider` 介面（輸入近期記錄與個人資料，輸出建議清單；訊息以 key 與參數表示）
- [x] 5.2 實作 `LocalRuleProvider` 純函式規則引擎（依最高完成等級、完攀率與風格，用 `shiftGrade` 推算下一階），同輸入同輸出
- [x] 5.3 實作 `AiSuggestionProvider`，任何錯誤、逾時或格式不符一律 fallback 到 `LocalRuleProvider`
- [x] 5.4 實作建議 UI，只依賴 `SuggestionProvider` 介面，由 UI 翻譯訊息 key
- [x] 5.5 依 `route-suggestions` spec 的每個 Scenario 撰寫 Vitest 測試，含 fallback 情境

## 6. profile（climber-profile）

- [x] 6.1 實作個人資料表單：顯示名稱、偏好等級制（V-scale / YDS）、風格、語言
- [x] 6.2 儲存後語言立即切換，並顯示「設定無法保存」提示（storage 不可用時）
- [x] 6.3 依 `climber-profile` spec 的每個 Scenario 撰寫 Vitest 測試

## 7. 測試與驗證

- [x] 7.1 `npm test` 全數通過
- [x] 7.2 `npm run lint` 無錯誤
- [x] 7.3 `npm run build` 成功（TypeScript strict 無錯誤）
- [x] 7.4 `openspec validate rebuild-climber-app` 通過
- [x] 7.5 逐一對照四份 spec，確認每個 Scenario 皆有對應測試

## 8. README / AGENTS

- [x] 8.1 撰寫 `README.md`：專案簡介、安裝與執行、scripts、資料儲存於瀏覽器的限制
- [x] 8.2 撰寫 `AGENTS.md`：技術堆疊、目錄結構、架構規則（feature → shared、不用 inline styles、UI 不直接存取 data 層）、i18n 與 gradeUtils 使用規範
