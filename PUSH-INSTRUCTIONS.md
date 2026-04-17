# 🚀 推送到 GitHub 指南

## ✅ 已完成的更改

以下文件已準備好並提交到本地 Git 倉庫：

### 新增文件（9 個）
1. `images/turning-flat.svg` - 扁平化車削圖示（512×512）
2. `images/milling-flat.svg` - 扁平化銑削圖示（512×512）
3. `images/grinding-flat.svg` - 扁平化研磨圖示（512×512）
4. `images/turning-optimized.svg` - 優化車削圖示（400×240）
5. `images/milling-optimized.svg` - 優化銑削圖示（400×240）
6. `images/grinding-optimized.svg` - 優化研磨圖示（400×240）
7. `assets/css/icon-animations.css` - CSS 動畫效果
8. `DEPLOYMENT-GUIDE.md` - 完整部署指南

### 修改文件
1. `index.html` - 更新為使用扁平化圖示 + 添加 CSS 引用

---

## 📍 文件位置

所有文件已準備在：
```
/tmp/metalcuttech/
```

---

## 🔐 推送到 GitHub（三種方法）

### 方法 1：使用 SSH（推薦）

如果您已設定 SSH 金鑰：

```bash
cd /tmp/metalcuttech
git remote set-url origin git@github.com:jianfulin/metalcuttech.git
git push -u origin main
```

---

### 方法 2：使用 GitHub Token

```bash
cd /tmp/metalcuttech
git remote set-url origin https://YOUR_TOKEN@github.com/jianfulin/metalcuttech.git
git push -u origin main
```

**取得 Token：**
1. 前往 https://github.com/settings/tokens
2. 點擊 "Generate new token (classic)"
3. 選擇權限：`repo`（完整控制）
4. 產生後複製 Token
5. 替換命令中的 `YOUR_TOKEN`

---

### 方法 3：手動上傳文件

如果無法使用 git push，可以手動上傳：

1. 前往 https://github.com/jianfulin/metalcuttech
2. 點擊 "Add file" → "Upload files"
3. 拖曳以下文件到上傳區域：
   - `images/turning-flat.svg`
   - `images/milling-flat.svg`
   - `images/grinding-flat.svg`
   - `images/turning-optimized.svg`
   - `images/milling-optimized.svg`
   - `images/grinding-optimized.svg`
   - `assets/css/icon-animations.css`
   - `DEPLOYMENT-GUIDE.md`
4. 提交訊息：`feat: 優化核心加工服務圖示`
5. 點擊 "Commit changes"

然後手動修改 `index.html`：

**在第 11 行後添加：**
```html
<link rel="stylesheet" href="/assets/css/icon-animations.css" />
```

**更新圖示路徑（約第 77-89 行）：**
```html
<!-- 將 -->
<img src="/images/turning.svg" alt="精密車削 (Turning)" />
<img src="/images/milling.svg" alt="CNC 銑削 (Milling)" />
<img src="/images/grinding.svg" alt="精密研磨 (Grinding)" />

<!-- 改為 -->
<img src="/images/turning-flat.svg" alt="精密車削 (Turning)" />
<img src="/images/milling-flat.svg" alt="CNC 銑削 (Milling)" />
<img src="/images/grinding-flat.svg" alt="精密研磨 (Grinding)" />
```

---

## 🌐 GitHub Pages 部署

如果您的網站使用 GitHub Pages：

1. 推送後，GitHub Pages 會自動部署（約 1-2 分鐘）
2. 前往 https://github.com/jianfulin/metalcuttech/actions 查看部署狀態
3. 完成後訪問 https://jianfulin.github.io/metalcuttech 查看效果

---

## ✅ 驗證清單

推送完成後，請確認：

- [ ] 所有 SVG 文件已上傳
- [ ] CSS 文件已上傳
- [ ] index.html 已更新
- [ ] 網站正常載入
- [ ] 圖示 Hover 動畫正常
- [ ] 響應式設計正常

---

## 📞 需要協助？

如果遇到問題：
1. 檢查 GitHub 帳戶權限
2. 確認 SSH 金鑰或 Token 有效
3. 查看 Git 錯誤訊息
4. 參考 DEPLOYMENT-GUIDE.md

---

**提交 Hash：** `159ffa8`
**提交訊息：** feat: 優化核心加工服務圖示
**日期：** 2026-04-18
