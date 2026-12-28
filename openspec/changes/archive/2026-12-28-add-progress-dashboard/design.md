## Context

climb-logging 已提供 repository 介面與等級驗證（`gradeUtils`）。儀表板需要的統計都可由記錄即時推導。

## Goals / Non-Goals

**Goals**
- 以純函式計算統計，易於單元測試。
- 儀表板唯讀。

**Non-Goals**
- 不保存統計快取。
- 不做路線建議（下一輪）。
- 不做跨等級制比較。

## Decisions

1. **`computeStats(records)` 純函式**，放在 `features/progress-dashboard`，無副作用、不碰儲存。回傳：
   - `total`：記錄總數（含 `sent` 與 `attempt`）。
   - `sent`：`sent` 記錄數。
   - `successRate`：`total === 0` 時為 `null`，否則 `Math.round(sent / total * 100)`。
   - `highestBySystem`：`{ v?, yds? }`，只計 `sent`，各制獨立，沒有 `sent` 的制不出現。
   - `monthly`：依 `YYYY-MM` 由舊到新排序；每月含各制最高 `sent` 等級，無 `sent` 的制為空（不填 0）。
2. **等級比較只用 `gradeUtils`**，同制內比較，不自行寫判斷，也不跨制。
3. **唯讀**：元件只呼叫 repository 的讀取方法，並透過 feature 介面取得資料，不直接存取 localStorage 或 data 層。
4. **空狀態**：記錄為 0（含儲存毀損以空列表啟動）時只顯示空狀態與新增記錄入口，不渲染統計與趨勢。
5. **i18n**：所有標籤、佔位文字、空狀態用 `t()`，沿用已保存語言。
6. 每次渲染由記錄重新推導，無額外同步。

## Risks / Trade-offs

- 記錄量大時每次渲染重算：資料量小，可用 `useMemo`，暫不優化。
- 日期格式異常的記錄：以 climb-logging 的驗證為準，`computeStats` 忽略無法解析月份的記錄於 `monthly`，但仍計入 `total`。
