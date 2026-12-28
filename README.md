# 攀岩夥伴 (Climbing Buddy)

攀岩夥伴是給攀岩者使用的網頁小工具，規劃功能包含記錄攀爬、管理個人資料、查看進度儀表板與取得路線建議。

> 目前狀態：僅完成第 1 輪（`bootstrap-app-shell`）的應用骨架，其餘功能尚未實作。

## 開發順序（五輪 OpenSpec change）

每一輪對應一個 OpenSpec change，依序進行：

1. `bootstrap-app-shell`
2. `add-climb-logging`
3. `add-climber-profile`
4. `add-progress-dashboard`
5. `add-route-suggestions`

## 開發指令

```bash
npm install   # 安裝相依套件
npm run dev   # 啟動開發伺服器
npm test      # 執行 Vitest 測試
npm run lint  # 型別檢查並禁止 inline style
npm run build # 型別檢查並建置
```

## 限制

- 不需要任何 API key，也不呼叫外部服務。
- 資料只存在瀏覽器的 localStorage：換瀏覽器或裝置不會同步，清除瀏覽器資料就會遺失。

## OpenSpec 驗證

```bash
openspec validate <change-name>
```

用來檢查進行中 change 的規格格式是否正確。每一輪實作前都要先通過驗證。
