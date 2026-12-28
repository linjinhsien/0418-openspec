## Context

原 0418 Climber App 累積了不必要的複雜度。本 change 在全新 repo 中重建，涵蓋四個 capability：`climb-logging`（記錄新增、列表、刪除、等級驗證、Maps 連結）、`climber-profile`（顯示名稱、偏好等級制與風格、語言）、`progress-dashboard`（總數、成功率、最高完成等級、月趨勢）、`route-suggestions`（依最高等級與風格產生建議）。

限制：純前端、無後端、無 API key；資料只存在瀏覽器；介面支援 zh-TW 與 en；V-scale（V0–V17）與 YDS（5.6–5.15d）不可跨制比較。

## Goals / Non-Goals

**Goals**
- 以最少相依與嚴格型別建立可維護的程式碼庫。
- 資料存取、等級驗證、建議產生各有單一入口，方便測試與日後替換。
- 四份 spec 的每個 Scenario 都能以 Vitest 單元測試驗證。

**Non-Goals**
- 後端 API、帳號登入、雲端同步。
- 地圖嵌入或地理編碼（只提供 Google Maps 查詢連結）。
- 記錄編輯功能。
- 舊 0418 資料或程式碼的遷移。
- 持久化路線建議。

## Decisions

### 技術堆疊：React 18 + Vite + TypeScript strict
使用 React 18 與 Vite，TypeScript 開啟 `strict`。執行期相依只有 `react` 與 `react-dom`；開發相依為 `vite`、`typescript`、`vitest` 及其必要型別與 React 外掛。不引入路由、狀態管理、表單、UI 或 i18n 套件，視圖切換用元件 state。
- 捨棄的替代方案：Next.js、Redux、react-i18next。需求規模小且無後端與 SSR，這些套件只增加維護成本。

### Repository 抽象與 localStorage
定義 `ClimbRepository` 與 `ProfileRepository` 介面，預設實作使用 `localStorage`。
- 介面不暴露 key 或序列化字串，日後可新增 Firestore 實作而不改 UI。
- 讀取時以 try/catch 與型別檢查處理毀損 JSON、格式不符與 `localStorage` 不可用；失敗時回傳空列表或預設值，不把例外丟給 UI。
- `localStorage` 不可用時退回記憶體實作，並讓 UI 顯示「設定無法保存」。
- 兩個 repository 使用各自的 key。個人資料存成單一 JSON 物件，缺少的欄位逐項補預設值，無效的列舉值退回預設。
- 寫入前先驗證；驗證失敗不呼叫 repository。
- 排序（日期降冪、同日以建立時間降冪）由純函式負責，不依賴儲存順序。

### 等級驗證：`gradeUtils` 為唯一來源
`shared/gradeUtils` 集中定義 V0–V17 與 YDS 5.6–5.15d 的有序清單，並提供 `isValidGrade(system, value)`、`compareGrades(system, a, b)`、`maxGrade(system, grades)`、`shiftGrade(system, value, offset)`（夾在合法範圍內）。
- 記錄表單、建議輸入、儀表板統計與規則引擎只呼叫這些函式，不自行寫正規表達式或清單。
- 比較只接受同一等級制，跨制呼叫視為錯誤。
- YDS 以清單索引排序，避免字串排序造成 5.10a 排在 5.6 之前。

### Decisions 續

#### 建議引擎：本地規則優先，AI provider 為可替換介面
定義 `SuggestionProvider` 介面，輸入為近期記錄與個人資料，輸出為建議清單。
- 預設實作 `LocalRuleProvider` 是純函式規則引擎（例如依近期最高完成等級與完攀率，用 `gradeUtils.shiftGrade` 推算下一階等級），不需網路，同樣輸入得到同樣輸出。
- `AiSuggestionProvider` 同樣實作此介面。任何錯誤、逾時或回傳格式不符時，一律 fallback 到 `LocalRuleProvider`，UI 不會看到例外。
- UI 只依賴 `SuggestionProvider` 介面，不知道實際使用哪一個實作。

#### i18n：自製字典，支援 zh-TW 與 en
- 以 `zh-TW` 與 `en` 兩份型別相同的字典物件，加上 `t(key)` 函式與語言 Context 實作，不引入 i18n 套件。
- 所有使用者可見字串都從字典取得，元件與規則引擎輸出不得硬編碼文字；建議引擎回傳訊息 key 與參數，由 UI 翻譯。
- 以 TypeScript 型別要求兩份字典 key 一致，缺 key 時編譯失敗。語言設定存於個人資料。

#### 架構規則
- UI 元件不直接存取 data 層，只透過 hook 或 service 呼叫 repository 介面。
- `shared` 不得 import 任何 feature 模組，依賴方向為 feature → shared。
- 不使用 inline styles（`style={{}}`），樣式一律放在 CSS 檔或 CSS Modules。
- 以 `npm run lint`（`tsc --noEmit` 加 grep 檢查 inline style 與 shared 反向 import）強制執行，不另加 ESLint 相依。

## Risks / Trade-offs
- `localStorage` 容量小且無跨裝置同步，清除瀏覽器資料會遺失記錄。取捨：換取零後端；repository 介面保留日後換 Firestore 的空間。
- 自製 i18n 沒有複數與日期格式化功能。目前只有兩種語言與簡單字串，可接受；語言增加時再評估套件。
- 本地規則建議較簡單，不如 AI 個人化。取捨：可離線、可測試、結果可預期。
- 架構規則靠 grep lint 檢查，涵蓋範圍有限；以測試與 code review 補足。

## Migration Plan
- 建立全新 repo，不沿用舊程式碼。原 0418 專案不修改、不搬移，繼續保持原狀。
- 不需資料遷移，新 app 使用自己的 `localStorage` key。
- 回退方式：不部署新 repo 即可，對原 0418 沒有影響。

## Open Questions
無。
