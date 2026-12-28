# climber-profile Specification

## Purpose

TBD - created by archiving change add-climber-profile. Update Purpose after archive.

## Requirements

### Requirement: Display name
系統 SHALL 允許使用者設定顯示名稱。顯示名稱 MUST 在去除前後空白後長度為 1 至 30 個字元。

#### Scenario: Save a valid display name
- **WHEN** 使用者輸入「小岩」並儲存
- **THEN** 系統 SHALL 儲存該顯示名稱並在介面中顯示

#### Scenario: Reject an invalid display name
- **WHEN** 使用者輸入僅含空白或超過 30 個字元的名稱並儲存
- **THEN** 系統 MUST 拒絕儲存、顯示驗證錯誤，並保留原有的顯示名稱

### Requirement: Preferred grade system
系統 SHALL 允許使用者選擇偏好等級制，值 MUST 為 `v` 或 `yds`。偏好等級制 SHALL 作為 climb-logging 新增記錄表單的預設等級制。

#### Scenario: Choose yds as preferred system
- **WHEN** 使用者將偏好等級制設為 `yds` 並儲存
- **THEN** 系統 SHALL 儲存該設定，且新增記錄表單 SHALL 預設選取 `yds`

#### Scenario: Reject an unsupported grade system
- **WHEN** 送出或讀取的偏好等級制不是 `v` 或 `yds`
- **THEN** 系統 MUST 拒絕該值並使用預設值 `v`

### Requirement: Preferred climbing style
系統 SHALL 允許使用者選擇偏好攀登風格，值 MUST 為 `bouldering`、`sport` 或 `trad`，且使用者 MAY 不選擇。

#### Scenario: Choose a preferred style
- **WHEN** 使用者選擇 `sport` 並儲存
- **THEN** 系統 SHALL 儲存偏好風格為 `sport`

#### Scenario: Reject an unsupported style
- **WHEN** 送出或讀取的偏好風格不在允許值之內
- **THEN** 系統 MUST 拒絕該值並將偏好風格視為未設定

### Requirement: Language switching
系統 SHALL 支援 `zh-TW` 與 `en` 兩種介面語言，並 MUST 允許使用者隨時切換，不需重新載入頁面。

#### Scenario: Switch to English
- **WHEN** 使用者將語言由 `zh-TW` 切換為 `en`
- **THEN** 系統 SHALL 立即以英文顯示所有介面文字，且 MUST NOT 變更使用者已輸入的記錄內容

#### Scenario: Unsupported language value
- **WHEN** 儲存的語言值不是 `zh-TW` 或 `en`
- **THEN** 系統 MUST 忽略該值並使用預設語言 `zh-TW`

### Requirement: Local persistence
系統 SHALL 將個人資料（顯示名稱、偏好等級制、偏好風格、語言）以單一 JSON 物件保存於瀏覽器 `localStorage`，且 MUST NOT 傳送至任何後端。資料 MUST 在重新整理頁面後保留。

#### Scenario: Profile survives reload
- **WHEN** 使用者儲存個人資料後重新整理頁面
- **THEN** 系統 SHALL 從 `localStorage` 讀回並套用相同的設定值

#### Scenario: Corrupted stored data
- **WHEN** `localStorage` 中的個人資料不是合法 JSON
- **THEN** 系統 MUST NOT 發生錯誤中斷，並 SHALL 改用預設值

#### Scenario: localStorage unavailable
- **WHEN** 瀏覽器禁止存取 `localStorage`
- **THEN** 系統 SHALL 以記憶體中的預設值繼續運作，並 SHOULD 提示使用者設定無法保存

### Requirement: Default profile values
在尚無已保存資料時，系統 SHALL 使用下列預設值：顯示名稱為空、偏好等級制為 `v`、偏好風格為未設定、語言為 `zh-TW`。

#### Scenario: First visit
- **WHEN** 使用者首次開啟應用且 `localStorage` 無個人資料
- **THEN** 系統 SHALL 以預設值顯示個人資料，且介面語言為 `zh-TW`

#### Scenario: Partial stored data
- **WHEN** 已保存資料缺少某些欄位
- **THEN** 系統 SHALL 僅對缺少的欄位套用預設值，並保留其餘已保存的值

### Requirement: Profile validation on save
系統 MUST 在儲存前驗證所有個人資料欄位。任一欄位無效時，系統 MUST NOT 寫入 `localStorage`，並 SHALL 在對應欄位旁顯示錯誤訊息。

#### Scenario: One invalid field blocks saving
- **WHEN** 使用者送出合法的偏好等級制，但顯示名稱超過 30 個字元
- **THEN** 系統 MUST NOT 寫入任何變更，並 SHALL 在顯示名稱欄位顯示錯誤

#### Scenario: All fields valid
- **WHEN** 所有欄位皆通過驗證並送出
- **THEN** 系統 SHALL 寫入 `localStorage` 並顯示儲存成功的回饋
