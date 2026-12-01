// Google Apps Script：Drive 資料夾 CSV 代理（免 API key、免 Google Cloud 專案）
// 部署：擴充功能 > Apps Script 貼上本檔 > 部署 > 新增部署 > 網頁應用程式
//   執行身分：我；誰可以存取：任何人
const FOLDER_ID = '1ROyUFS1n6NzdxIpXva-HZbCtukjhXcXD';

function doGet(e) {
  const folder = DriveApp.getFolderById(FOLDER_ID);
  const id = e && e.parameter && e.parameter.id;

  if (id) {
    // 回傳單一 CSV 內容（僅限此資料夾內的檔案）
    const files = folder.getFiles();
    while (files.hasNext()) {
      const f = files.next();
      if (f.getId() === id) {
        return ContentService.createTextOutput(f.getBlob().getDataAsString('UTF-8'))
          .setMimeType(ContentService.MimeType.TEXT);
      }
    }
    return ContentService.createTextOutput('not found').setMimeType(ContentService.MimeType.TEXT);
  }

  // 列出資料夾內所有 CSV
  const list = [];
  const files = folder.getFiles();
  while (files.hasNext()) {
    const f = files.next();
    if (/\.csv$/i.test(f.getName())) list.push({ id: f.getId(), name: f.getName() });
  }
  return ContentService.createTextOutput(JSON.stringify(list))
    .setMimeType(ContentService.MimeType.JSON);
}
