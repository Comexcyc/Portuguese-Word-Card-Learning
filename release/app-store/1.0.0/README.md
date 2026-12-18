# Portuguese Word Card · iOS 1.0.0 发布资料

![简体中文商店截图预览](preview.png)

基于 [1184d6c](https://github.com/Comexcyc/Portuguese-Word-Card-Learning/commit/1184d6c2601f3622cb355cee193cdf62b19d9b6d) 的 iOS Release 模拟器构建。2026-12-18 制作。本目录用于备份和审阅，未提交至 Apple。

## 交付清单

- [简体中文商店文案](listing.md) 含名称、副标题、宣传文本、关键词和描述。按字段复制，不要包含标题。建议主类别选「教育」。
- [商店截图](zh-Hans/) 按文件名前缀上传到简体中文 iPhone 截图区。单张 1320 × 2868 像素，竖版、不透明 PNG。[Apple 截图规格](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)
- [原始截屏](captures/) 和 [排版脚本](render.swift) 用于复用。预览拼图不用于上传。
- [审核备注](review.md) 可放入审核信息备注。另在后台填写审核联系人，不要将私人资料提交到仓库。
- [支持与隐私网页草稿](web/index.html) 可本地预览。发布前把两处 SUPPORT_EMAIL 替换成公开支持邮箱，核实反馈保留方式、最终 SDK 数据处理和网站托管政策，更新日期，部署到公开 HTTPS 地址。用 #support 和 #privacy 分别定位。还需在 App 内加入方便访问的隐私政策入口并完成后台隐私问卷。

## 更新截图

在独立的 iPhone 大屏模拟器上运行 Release 版，设置简体中文。样例进度包含五个到期词 pão、leite、maçã、queijo 和 café，用来展示复习入口。录入样例时勿使用真实用户的进度。截图展示的是实际 App，卡片正反面选用相同的词。配对顺序随机。

在 macOS 上替换 captures 中对应的同名文件，然后从此目录运行以下命令。渲染使用系统苹方与 Avenir Next。

```sh
swift render.swift
sips -g pixelWidth -g pixelHeight -g hasAlpha zh-Hans/*.png
```

逐张确认没有弹窗、个人资料或过期文案。更新版本时复制到新的版本目录并同步文案和审核备注。应用插图来源及改编说明见 [PICTOGRAMS.md](../../../PICTOGRAMS.md) 和 [许可](../../../TWEMOJI-LICENSE.txt)。
