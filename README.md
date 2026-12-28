# 0418-openspec：攀岩夥伴（OpenSpec 重做版）

以 OpenSpec 規格驅動方式，重新實作原 0418 攀岩夥伴應用。

## 與原 0418 的差異

- 不使用任何 API key。
- 不使用 localStorage 以外的外部服務；本版也不依賴舊版的 localStorage 資料格式，改以規格定義的資料層為準。
- 所有功能與架構以 OpenSpec change 為唯一規格來源。

## 功能

1. 路線／難度（grade）記錄與驗證
2. 攀登紀錄管理
3. 夥伴資訊管理
4. 多語系介面（i18n）

> 四項功能的精確定義以 `openspec/changes/rebuild-climber-app` 內的 specs 為準。

## 開發指令

```bash
npm install     # 安裝相依套件
npm run dev     # 啟動開發伺服器
npm test        # 執行測試
npm run lint    # 程式碼檢查
npm run build   # 建置正式版
```

## OpenSpec

- Change 路徑：`openspec/changes/rebuild-climber-app`
- 驗證指令：

```bash
openspec validate rebuild-climber-app
```

## 限制

- 資料只存在使用者瀏覽器本機，沒有後端與雲端同步。
- 清除瀏覽器資料、更換瀏覽器或裝置，資料不會隨之保留。
