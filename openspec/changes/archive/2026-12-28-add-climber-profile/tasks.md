## 1. 資料與驗證

- [x] 1.1 在 `src/features/profile` 定義 `Profile` 型別與預設值（displayName 空、gradeSystem `v`、style `null`、language `zh-TW`）
- [x] 1.2 實作 `validation.ts`：displayName trim 後 1-30、gradeSystem 用 `gradeUtils`、style 允許 `null`、language 白名單
- [x] 1.3 實作 `profileRepository`：`load()` 對毀損 JSON、不可用的 `localStorage`、缺漏或不合法欄位回傳預設值；`save()` 驗證失敗不寫入

## 2. 介面與 i18n

- [x] 2.1 在 `src/shared` i18n 加入語言即時切換介面，並補齊 zh-TW 與 en 文案
- [x] 2.2 實作 `ProfilePage`：四個欄位、欄位旁錯誤訊息、儲存成功回饋、無法保存提示
- [x] 2.3 儲存成功後立即切換語言，且不改動已輸入的記錄
- [x] 2.4 提供偏好等級制讀取介面，供新增記錄表單作為預設等級制
- [x] 2.5 將個人資料頁接上路由與導覽

## 3. 測試與收尾

- [x] 3.1 單元測試：驗證規則（空白名稱、30 與 31 字元、不合法等級制、風格 `null`）
- [x] 3.2 單元測試：repository 的毀損 JSON、缺漏欄位、`localStorage` 不可用
- [x] 3.3 元件測試：儲存、驗證錯誤、語言即時切換
- [x] 3.4 執行 `openspec validate add-climber-profile`、`npm test`、`npm run lint`、`npm run build` 皆通過
