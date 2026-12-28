## Context

應用使用 React 18、Vite、TypeScript（strict）。bootstrap-app-shell 與 add-climb-logging 已完成，已有 `src/shared` 的 i18n 與 `gradeUtils`。本 change 新增 `climber-profile`，不涉及 progress-dashboard 與 route-suggestions。

## Goals / Non-Goals

**Goals:**

- 提供個人資料的編輯、驗證、本機保存與語言即時切換。
- 毀損或不合法的已存資料不造成錯誤，回到預設值。

**Non-Goals:**

- 後端同步、帳號系統、progress-dashboard、route-suggestions。

## Decisions

1. **模組位置**：`src/features/profile`，內含 `types.ts`、`validation.ts`、`profileRepository.ts`、`ProfilePage.tsx`。`src/shared` 不 import `features`；語言切換所需的 i18n 狀態放在 `src/shared`，由 profile feature 呼叫其介面。
2. **顯示名稱驗證**：先 `trim()`，長度須為 1 至 30；儲存的是 trim 後的值。無效時回傳欄位錯誤，不寫入、不改動原值。
3. **等級制**：值為 `v` 或 `yds`，預設 `v`。驗證使用 `gradeUtils`，不自行寫判斷。
4. **偏好風格可為 `null`**：`bouldering`、`sport`、`trad` 或 `null`（未設定）。不合法的值讀取時視為 `null`。
5. **語言**：`zh-TW` 或 `en`，不合法時用 `zh-TW`。儲存成功後立即呼叫 i18n 切換，不重新載入頁面，也不影響已輸入的記錄。
6. **Repository**：UI 不直接碰 `localStorage`，只透過 `profileRepository`（`load()`、`save()`）。`load()` 在 JSON 解析失敗、非物件或 `localStorage` 不可用時回傳預設值；欄位缺漏或不合法時逐欄補預設。`save()` 在任一欄位無效時不寫入。
7. **預設值給 climb-logging**：profile feature 提供讀取偏好等級制的介面，表單透過該介面取預設，不直接讀 repository。
8. **文字**：所有使用者可見字串（含驗證錯誤、儲存成功、無法保存提示）使用 `t()`，zh-TW 與 en 皆補齊；不使用 inline style。

## Risks / Trade-offs

- `localStorage` 可能被禁用：以記憶體預設值運作並提示無法保存，代價是重新整理後設定遺失。
- 逐欄補預設可能掩蓋資料問題：可接受，因為資料只存在本機且無法由使用者以外的人修正。
