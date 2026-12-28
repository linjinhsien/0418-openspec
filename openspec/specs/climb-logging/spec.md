# climb-logging Specification

## Purpose

TBD - created by archiving change rebuild-climber-app. Update Purpose after archive.

## Requirements

### Requirement: Climb record fields
系統 SHALL 允許使用者建立攀登記錄，包含路線名、等級、日期、地點文字、結果與備註。結果 MUST 為 `sent` 或 `attempt` 其中之一。備註為選填。

#### Scenario: Create a complete record
- **WHEN** 使用者填寫路線名、等級、日期、地點、結果並送出
- **THEN** 系統 SHALL 儲存該記錄並顯示在列表中

#### Scenario: Create a record without notes
- **WHEN** 使用者未填備註並送出其餘合法欄位
- **THEN** 系統 SHALL 成功儲存記錄

### Requirement: Grade systems
系統 SHALL 支援 V-scale（V0–V17）與 YDS（5.6–5.15d）兩種等級制，並 MUST 在每筆記錄中保存等級制與等級值。

#### Scenario: Select a V-scale grade
- **WHEN** 使用者選擇 V-scale 並選取 V5
- **THEN** 系統 SHALL 以 V-scale 與 V5 儲存該記錄

#### Scenario: Select a YDS grade
- **WHEN** 使用者選擇 YDS 並選取 5.11a
- **THEN** 系統 SHALL 以 YDS 與 5.11a 儲存該記錄

#### Scenario: Grade value does not match system
- **WHEN** 送出的等級值不屬於所選等級制
- **THEN** 系統 MUST 拒絕儲存並顯示驗證錯誤

### Requirement: Location text and Maps link
系統 SHALL 以純文字儲存地點，且 MUST NOT 需要任何 API key。當地點不為空時，系統 SHALL 顯示指向 Google Maps 搜尋的連結，查詢字串 MUST 經 URL 編碼並在新分頁開啟。

#### Scenario: Show Maps link for a location
- **WHEN** 記錄的地點為「龍洞 攀岩」
- **THEN** 系統 SHALL 顯示連結 `https://www.google.com/maps/search/?api=1&query=` 加上編碼後的地點文字

#### Scenario: Empty location has no link
- **WHEN** 記錄的地點為空
- **THEN** 系統 MUST NOT 顯示 Maps 連結

### Requirement: Required field validation
系統 MUST 驗證路線名、等級、日期與結果為必填；路線名去除前後空白後 MUST 不為空。驗證失敗時系統 SHALL 不儲存並在對應欄位顯示錯誤訊息。

#### Scenario: Missing route name
- **WHEN** 使用者未填路線名或僅輸入空白並送出
- **THEN** 系統 SHALL 不儲存記錄並在路線名欄位顯示錯誤

#### Scenario: Missing date
- **WHEN** 使用者未選擇日期並送出
- **THEN** 系統 SHALL 不儲存記錄並在日期欄位顯示錯誤

#### Scenario: Invalid input is not persisted
- **WHEN** 驗證失敗
- **THEN** repository 中的記錄數量 MUST 維持不變

### Requirement: Record list ordering
系統 SHALL 以日期由新到舊顯示記錄列表；日期相同時 SHALL 以建立時間由新到舊排序。

#### Scenario: Records sorted by date descending
- **WHEN** 列表包含日期為 2026-01-01、2026-03-01、2026-02-01 的記錄
- **THEN** 系統 SHALL 依 2026-03-01、2026-02-01、2026-01-01 的順序顯示

#### Scenario: Same date ordered by creation time
- **WHEN** 兩筆記錄日期相同
- **THEN** 較晚建立的記錄 SHALL 排在前面

### Requirement: Delete a record
系統 SHALL 允許使用者刪除單筆記錄，刪除前 MUST 要求確認。確認後記錄 SHALL 從 repository 與列表中移除。

#### Scenario: Confirm deletion
- **WHEN** 使用者點擊刪除並確認
- **THEN** 系統 SHALL 移除該記錄且列表不再顯示

#### Scenario: Cancel deletion
- **WHEN** 使用者點擊刪除後取消
- **THEN** 系統 MUST 保留該記錄

### Requirement: Persistence through repository abstraction
系統 SHALL 經由 repository 介面讀寫記錄，預設實作 SHALL 使用 localStorage。UI 元件 MUST NOT 直接存取 localStorage。

#### Scenario: Records survive reload
- **WHEN** 使用者新增記錄後重新載入頁面
- **THEN** 系統 SHALL 從 localStorage 還原並顯示該記錄

#### Scenario: Corrupted storage data
- **WHEN** localStorage 內容不是合法 JSON 或格式不符
- **THEN** 系統 SHALL 以空列表啟動且 MUST NOT 崩潰

### Requirement: Localized interface
系統 SHALL 提供 zh-TW 與 en 兩種介面語言，涵蓋標籤、按鈕、驗證訊息與結果文字。使用者選擇的語言 SHALL 被保存。

#### Scenario: Switch language
- **WHEN** 使用者將語言切換為 en
- **THEN** 記錄表單與列表的文字 SHALL 以英文顯示

#### Scenario: Language persisted
- **WHEN** 使用者選擇語言後重新載入頁面
- **THEN** 系統 SHALL 沿用先前選擇的語言
