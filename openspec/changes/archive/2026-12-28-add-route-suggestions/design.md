## Context

等級驗證與比較已由 `gradeUtils` 提供。本輪只需純函式與一個表單，不需後端；「AI provider」以介面抽象，目前僅有本地規則實作。

## Goals / Non-Goals

**Goals**
- 以 `SuggestionProvider` 介面隔離建議來源，方便日後加入其他 provider。
- 相同輸入得到相同結果（決定性）。
- 單一 provider 失敗不讓流程失敗。

**Non-Goals**
- 不串接真實外部 AI 服務。
- 不保存建議，也不保存輸入。
- 不跨等級制比較或轉換。

## Decisions

1. **介面**：`SuggestionProvider { getSuggestions(input): Promise<Suggestion[]> }`。`input = { system: 'v' | 'yds', grade: string, style: 'bouldering' | 'sport' | 'trad' }`；`Suggestion = { grade, style, reason }`。
2. **輸入驗證**：風格須為三者之一；等級用 `gradeUtils` 驗證且須屬所選等級制（YDS 搭 V5 拒絕）。驗證失敗回傳錯誤，不呼叫任何 provider。
3. **`LocalRuleProvider`**：以 `shiftGrade(grade, offset)` 取得 offset 為 -1、0、+1 的三條建議（比輸入低一級、同級、高一級），各附理由（i18n key）。`shiftGrade` 使用 `gradeUtils` 的等級序列，超出該制範圍時夾在邊界（V0 的 -1 與 V17 的 +1 取邊界值），因此邊界仍回傳 3 條且皆合法。同級夾在邊界時三條等級可能重複，以 offset 區分理由。輸出僅由輸入決定，無隨機與時間。
4. **`getSuggestions(input, providers)`**：驗證後依序嘗試 providers；某個 provider 拋錯或逾時就換下一個，第一個成功的結果回傳。`providers` 預設為 `[LocalRuleProvider]`，並以最後一個本地 provider 作為備援，確保不因單一 provider 失敗而整體失敗。全部失敗才回傳錯誤。
5. **不保存**：建議只存在於元件 state 與當次回應；不寫 localStorage、不經 data 層。重新整理後須重新送出。
6. **UI**：元件透過 feature 介面呼叫 `getSuggestions`，不直接碰 data 層；文字用 `t()`，不用 inline style。
7. 若 profile 已有最高等級，可預填表單，但使用者仍可修改（只讀取，不寫入）。

## Risks / Trade-offs

- 邊界夾取讓 V0/V17 的建議可能出現重複等級；以理由區分，換取「至少 3 條且合法」的簡單規則。
- provider 逾時值為固定常數，未做可設定化。
