# route-suggestions Specification

## Purpose

TBD - created by archiving change add-route-suggestions. Update Purpose after archive.

## Requirements

### Requirement: Suggestion input
系統 SHALL 允許使用者輸入最高完成等級（等級制與等級值）與偏好風格。偏好風格 MUST 為 `bouldering`、`sport`、`trad` 其中之一。等級值 MUST 屬於所選等級制（V-scale V0–V17 或 YDS 5.6–5.15d）。

#### Scenario: Submit valid input
- **WHEN** 使用者選擇 V-scale、V5 與風格 `bouldering` 並送出
- **THEN** 系統 SHALL 產生建議結果

#### Scenario: Grade does not match system
- **WHEN** 使用者選擇 YDS 但等級值為 V5
- **THEN** 系統 MUST 拒絕產生建議並顯示驗證錯誤

#### Scenario: Unknown style
- **WHEN** 送出的風格不是 `bouldering`、`sport`、`trad` 之一
- **THEN** 系統 MUST 拒絕產生建議並顯示驗證錯誤

### Requirement: Local rule engine suggestions
系統 SHALL 以本地規則引擎，依輸入的最高等級與偏好風格產生至少 3 條路線建議。每條建議 MUST 包含目標等級（或等級範圍）、風格與一段理由說明。建議的等級 MUST 與輸入使用相同等級制，且 MUST NOT 跨制比較或轉換。相同輸入 SHALL 產生相同建議。

#### Scenario: At least three suggestions
- **WHEN** 使用者輸入 V-scale、V4 與風格 `bouldering`
- **THEN** 系統 SHALL 回傳至少 3 條建議，每條皆含等級、風格與理由

#### Scenario: Suggestions use same grade system
- **WHEN** 使用者輸入 YDS 5.10a 與風格 `sport`
- **THEN** 所有建議的等級 SHALL 為 YDS 等級，且 MUST NOT 出現 V-scale 等級

#### Scenario: Deterministic output
- **WHEN** 使用者以相同輸入連續送出兩次
- **THEN** 兩次結果 SHALL 相同

#### Scenario: Grade near range boundary
- **WHEN** 使用者輸入的最高等級為等級制的最低或最高值（如 V0 或 V17）
- **THEN** 系統 SHALL 仍回傳至少 3 條建議，且所有等級 MUST 落在該等級制的合法範圍內

### Requirement: AI provider fallback
當主要 AI provider 無法回應時，系統 SHALL 自動切換至備援 provider 產生路線建議，且 MUST NOT 因單一 provider 失敗而讓整個建議流程失敗。

#### Scenario: 主要 provider 失敗時改用備援
- **WHEN** 使用者請求路線建議，且主要 AI provider 逾時或回傳錯誤
- **THEN** 系統 SHALL 改用備援 provider 重新產生建議，並將結果正常回傳給使用者

### Requirement: Suggestions are not persisted
系統 MUST NOT 將 AI 產生的路線建議寫入任何持久化儲存；建議 SHALL 僅存在於當次請求的回應中。

#### Scenario: 建議產生後不留存
- **WHEN** 系統完成一次路線建議並回傳給使用者
- **THEN** 系統 MUST NOT 在資料庫或其他持久化儲存中保存該建議內容，重新整理或再次請求時 SHALL 重新產生
