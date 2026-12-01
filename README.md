# Taiwan Building Damage Visualization Dashboard

## 📋 專案介紹

台灣建物損壞視覺化儀表板，使用 ArcGIS Maps SDK for JavaScript 建立 3D 地圖，展示地震損壞評估與紅黃單標註。

## 🎯 主要功能

### 🏗️ 建物損壞視覺化
- **3D 建物模型**：顯示嘉義縣、臺南市、嘉義市的建物
- **損壞等級分類**：
  - 🔴 **倒塌 (collapse)**：完全損壞建物
  - 🟠 **嚴重 (extensive)**：嚴重損壞建物  
  - 🟡 **中等 (moderate)**：中度損壞建物
  - 🟢 **輕微 (slight)**：輕微損壞建物
- **互動式過濾**：點擊按鈕或圓餅圖切換顯示

### 📊 數據分析
- **圓餅圖統計**：即時顯示各損壞等級比例
- **雙向互動**：圓餅圖與控制面板連動
- **灰階效果**：關閉圖層時自動灰階顯示

### 🏷️ 紅黃單圖層
- **官方圖標**：使用國家災害防救科技中心標準圖標
- **Callout 標註**：從地面立桿連接到圖標
- **建物匹配**：利用 MODEL_NAME 精確對應建物
- **獨立控制**：紅單/黃單分別開關

## 🗂️ 資料來源

面板上方的下拉選單可切換地震事件。事件由 CSV 檔名決定：

- `<事件名>.csv`：建物損壞狀態（欄位 `EQID, County, Township, BUILD_ID, status`）
- `<事件名>_紅黃單.csv`：紅黃單（選填，欄位 `dmg_name, dmg_lon, dmg_lat, dmg_city, dmg_town, type, dmg_sorce, MODEL_NAME`）

在 `index.html` 的 `DATA_SOURCE` 設定來源：

- `type: 'local'`：讀取 `data/events.json`（事件名陣列）與 `data/*.csv`
- `type: 'script'`（目前使用）：透過 Apps Script 網頁應用程式讀取 Drive 資料夾，腳本見 `apps-script/Code.gs`，免 API key。紅黃單檔震後才上傳，缺檔時自動隱藏紅黃單區塊
- `type: 'drive'`：讀取 Google Drive 資料夾內所有 CSV。資料夾需設為「知道連結者可檢視」，並填入 `driveFolderId` 與 `driveApiKey`（Google Cloud 啟用 Drive API，API key 限制 HTTP referrer）。新增事件只要把 CSV 丟進資料夾即可。

可用 `?event=事件名` 直接開啟指定事件。

## 🛠️ 技術架構

### 前端技術
- **ArcGIS Maps SDK for JavaScript v4.31**
- **HTML5 + CSS3 + Vanilla JavaScript**
- **Canvas API**：圓餅圖繪製
- **SVG**：圖標生成

### 地圖功能
- **SceneView**：3D 場景視圖
- **SceneLayer**：3D 建物圖層
- **GraphicsLayer**：紅黃單標註圖層
- **UniqueValueRenderer**：損壞等級渲染
- **PointSymbol3D + Callout**：3D 點符號與標註線

## 🚀 快速開始

### 本地執行
1. 克隆儲存庫：
   ```bash
   git clone https://github.com/YOUR_USERNAME/taiwan-building-damage-map.git
   cd taiwan-building-damage-map
   ```

2. 啟動本地伺服器：
   ```bash
   # 使用 Python
   python -m http.server 8000
   
   # 或使用 Node.js
   npx serve .
   ```

3. 開啟瀏覽器：
   ```
   http://localhost:8000
   ```

### 線上檢視
直接訪問 GitHub Pages 網站：
```
https://YOUR_USERNAME.github.io/taiwan-building-damage-map/
```

## 📱 使用說明

### 基本操作
- **旋轉地圖**：滑鼠左鍵拖曳
- **縮放地圖**：滑鼠滾輪
- **平移地圖**：滑鼠右鍵拖曳

### 圖層控制
- **損壞等級**：點擊控制面板卡片切換顯示
- **圓餅圖**：點擊扇形區域過濾對應等級
- **紅黃單**：獨立控制紅單/黃單圖層

### 資料分析
- **統計資訊**：查看各類型建物數量
- **空間對應**：比較損壞評估與紅黃單分佈
- **3D 視角**：多角度觀察災損情況

## 🎨 設計特色

### 視覺設計
- **現代化介面**：圓角卡片、柔和陰影
- **響應式佈局**：適配不同螢幕尺寸
- **色彩系統**：直觀的損壞等級色彩

### 互動體驗
- **流暢動畫**：平滑的過渡效果
- **即時回饋**：即時更新統計資訊
- **直觀操作**：點擊式圖層控制

## 🔧 開發說明

### 檔案結構
```
taiwan-building-damage-map/
├── index.html              # 主頁面
├── data/                   # 資料檔案
│   ├── EQEvt_20250121損壞狀態.csv
│   └── 0121大埔地震紅黃單_MDUES-2.csv
├── README.md               # 專案說明
└── .gitignore             # Git 忽略檔案
```

### 核心功能
- **loadCSV()**：載入建物損壞資料
- **loadRedYellowData()**：載入紅黃單資料
- **applyVisualization()**：應用 3D 渲染
- **drawPieChart()**：繪製圓餅圖
- **getBuildingGeometry()**：建物幾何匹配

## 📄 授權

本專案採用 MIT 授權，詳見 LICENSE 檔案。

## 🤝 貢獻

歡迎提交 Issue 或 Pull Request 來改善這個專案。

## 📞 聯絡方式

如有問題或建議，請透過 GitHub Issues 聯繫。

---

**注意**：本專案使用 ArcGIS Maps SDK for JavaScript，請遵守相關使用條款。
