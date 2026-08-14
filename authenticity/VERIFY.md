# 創作者大頭貼防偽驗證

這套機制驗證簽章清單 `authenticity.json` 所指定的大頭貼（目前為 `assets/creator-avatar-v2.png`）是否仍是由創作者金鑰簽署的完全相同檔案。

## 一鍵驗證

在 Windows PowerShell 中切換到網站資料夾後執行：

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\verify-authenticity.ps1
```

成功時會顯示 `VERIFIED`。只要圖片、清單、簽章或公鑰任一檔案被修改，驗證就會失敗。

## 公開驗證檔案

- `authenticity.json`：擁有者 Threads ID、圖片 SHA-256、公鑰指紋與簽署時間
- `authenticity.sig`：ECDSA P-256 數位簽章
- `creator-public-key.ecc`：公開驗證金鑰，不含私鑰

## 信任邊界

數位簽章能證明檔案由同一把私鑰簽署，不能單靠自己證明現實世界身分。建議創作者在 Threads 個人簡介或置頂貼文公布 `publicKeyFingerprint`，並在 Threads 個人檔案放上本網站連結；網站已用 `rel="me"` 連回 `@louis.chen_11100`，形成雙向身分連結。

截圖、社群平台重新壓縮或另存的圖片通常會改變檔案位元，因此應下載網站提供的原始 PNG 再驗證。
