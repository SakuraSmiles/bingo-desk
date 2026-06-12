# Icons

Tauri 2 需要这些图标文件用于打包。占位说明：

- `32x32.png` — Windows 任务栏
- `128x128.png` — Linux 应用图标
- `128x128@2x.png` — 高 DPI
- `icon.icns` — macOS
- `icon.ico` — Windows

**当前状态**：M0 阶段未生成真实图标。`pnpm tauri build` 之前需要：

```bash
# 使用 tauri icon 命令从单一源图生成全套
pnpm tauri icon path/to/source.png
```

或者从 `tauri create` 默认模板复制占位图（仅用于本地开发）。
