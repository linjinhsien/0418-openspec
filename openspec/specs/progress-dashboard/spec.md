# progress-dashboard Specification

## Purpose

TBD - created by archiving change add-progress-dashboard. Update Purpose after archive.

## Requirements

### Requirement: Total climb count
系統 SHALL 在儀表板顯示總攀登數，其值 MUST 等於 climb-logging 中所有記錄的數量（含 `sent` 與 `attempt`）。

#### Scenario: Count all records
- **WHEN** 記錄包含 3 筆 `sent` 與 2 筆 `attempt`
- **THEN** 儀表板 SHALL 顯示總攀登數為 5

#### Scenario: Count updates after change
- **WHEN** 使用者在 climb-logging 新增或刪除一筆記錄後回到儀表板
- **THEN** 總攀登數 SHALL 反映最新的記錄數量

### Requirement: Success rate
系統 SHALL 顯示成功率，定義為 `sent` 記錄數除以總記錄數，並以百分比顯示且四捨五入至整數。總記錄數為 0 時，系統 MUST NOT 計算除法，且 MUST NOT 顯示 `NaN` 或 `Infinity`。

#### Scenario: Compute success rate
- **WHEN** 記錄共 4 筆，其中 3 筆為 `sent`
- **THEN** 儀表板 SHALL 顯示成功率為 75%

#### Scenario: Rounded percentage
- **WHEN** 記錄共 3 筆，其中 1 筆為 `sent`
- **THEN** 儀表板 SHALL 顯示成功率為 33%

#### Scenario: No records avoids division by zero
- **WHEN** 記錄數為 0
- **THEN** 系統 MUST NOT 顯示 `NaN` 或 `Infinity`

### Requirement: Highest completed grade
系統 SHALL 顯示最高完成等級，僅統計結果為 `sent` 的記錄；`attempt` 記錄 MUST NOT 納入。V-scale 與 YDS 為不同等級制，系統 MUST NOT 跨制比較，SHALL 對每個有 `sent` 記錄的等級制各自顯示最高等級。

#### Scenario: Highest V-scale grade
- **WHEN** V-scale 的 `sent` 記錄為 V3、V5、V4
- **THEN** 儀表板 SHALL 顯示 V-scale 最高完成等級為 V5

#### Scenario: Attempts are excluded
- **WHEN** 最高等級 V8 的記錄結果為 `attempt`，其餘 `sent` 記錄最高為 V5
- **THEN** 儀表板 SHALL 顯示最高完成等級為 V5

#### Scenario: Both grade systems present
- **WHEN** 同時存在 V-scale `sent` 記錄（最高 V4）與 YDS `sent` 記錄（最高 5.10a）
- **THEN** 儀表板 SHALL 分別顯示 V4 與 5.10a，且 MUST NOT 合併為單一等級

#### Scenario: No sent records
- **WHEN** 所有記錄皆為 `attempt`
- **THEN** 最高完成等級 SHALL 顯示為無資料的佔位文字

### Requirement: Monthly grade trend
系統 SHALL 依日曆月份（以記錄日期的年月為準）呈現等級趨勢，每個月份 SHALL 顯示該月各等級制中 `sent` 記錄的最高等級。月份 MUST 依時間由舊到新排列。沒有 `sent` 記錄的月份 MUST NOT 顯示等級值，且 MUST NOT 以 0 或推測值代替。

#### Scenario: Highest grade per month
- **WHEN** 2026-01 有 V2、V4 的 `sent` 記錄，2026-02 有 V3 的 `sent` 記錄
- **THEN** 趨勢 SHALL 顯示 2026-01 為 V4、2026-02 為 V3

#### Scenario: Months ordered chronologically
- **WHEN** 記錄分布於 2026-03、2026-01、2026-02
- **THEN** 趨勢 SHALL 依 2026-01、2026-02、2026-03 的順序排列

#### Scenario: Month with only attempts
- **WHEN** 某月份僅有 `attempt` 記錄
- **THEN** 該月份 MUST NOT 顯示等級值

#### Scenario: Separate trend per grade system
- **WHEN** 同一月份同時有 V-scale 與 YDS 的 `sent` 記錄
- **THEN** 趨勢 SHALL 分別呈現兩種等級制，MUST NOT 混合比較

### Requirement: Empty state
當沒有任何攀登記錄時，系統 SHALL 顯示空狀態訊息並引導使用者前往新增記錄，且 MUST NOT 顯示統計數值、成功率或趨勢圖表。

#### Scenario: No records
- **WHEN** repository 中沒有任何記錄並開啟儀表板
- **THEN** 系統 SHALL 顯示空狀態訊息與前往新增記錄的入口

#### Scenario: First record clears empty state
- **WHEN** 使用者新增第一筆記錄後回到儀表板
- **THEN** 系統 MUST NOT 再顯示空狀態，且 SHALL 顯示統計數值

#### Scenario: Corrupted storage shows empty state
- **WHEN** climb-logging 因儲存資料毀損而以空列表啟動
- **THEN** 儀表板 SHALL 顯示空狀態且 MUST NOT 崩潰

### Requirement: Read-only data from climb-logging
儀表板 SHALL 僅透過 climb-logging 使用的 repository 介面讀取記錄，所有統計值 MUST 由讀取到的記錄即時推導。儀表板 MUST NOT 新增、修改或刪除任何記錄，亦 MUST NOT 自行保存另一份統計資料或直接存取 localStorage。

#### Scenario: Dashboard does not write
- **WHEN** 使用者開啟並瀏覽儀表板
- **THEN** repository 的寫入與刪除方法 MUST NOT 被呼叫

#### Scenario: Statistics derived from source records
- **WHEN** climb-logging 的記錄內容改變
- **THEN** 儀表板的統計值 SHALL 依最新記錄重新推導，無需額外同步步驟

### Requirement: Localized dashboard
儀表板 SHALL 以 zh-TW 與 en 顯示所有標籤、空狀態與佔位文字，並 SHALL 沿用 climb-logging 已保存的語言選擇。

#### Scenario: Dashboard follows language
- **WHEN** 使用者將語言切換為 en
- **THEN** 儀表板的標籤與空狀態訊息 SHALL 以英文顯示
