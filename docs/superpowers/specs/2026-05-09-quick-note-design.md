# 轻量随手记 - 设计文档

## 概述

一个Windows桌面小工具，平时隐藏在系统托盘，通过快捷键快速打开极简输入窗口，记录内容追加到按日期命名的Markdown文件。

## 技术选型

- **框架**: C# / WPF (.NET 8+)
- **全局热键**: Win32 API `RegisterHotKey` / `UnregisterHotKey`
- **配置存储**: JSON文件 (`%AppData%/QuickNote/config.json`)
- **笔记存储**: Markdown文件 (`用户文档/QuickNote/{日期}.md`)

## 功能需求

### 核心功能 (MVP)

1. **系统托盘**
   - 应用启动后最小化到系统托盘
   - 托盘图标 + 右键菜单（设置、退出）

2. **全局快捷键**
   - 默认: Ctrl+Alt+Q
   - 支持自定义配置
   - 冲突时托盘气泡提示

3. **极简输入窗口**
   - 单行输入框 + 确认按钮
   - 回车确认，自动追加到文件
   - 记住上次窗口位置
   - 输入后自动清空、自动隐藏（可选）

4. **笔记写入**
   - 按日期分文件: `2026-05-09.md`
   - 格式: `- HH:mm 内容\n`
   - 自动创建文件和目录

5. **设置窗口**
   - 笔记保存目录
   - 快捷键配置
   - 自启动开关

### 后续迭代

- 最近记录查看
- 多行输入支持
- 搜索功能
- 标签/分类

## 界面设计

### 输入窗口
```
┌─────────────────────────────────┐
│  [输入内容...]            [确定] │
└─────────────────────────────────┘
```
- 窗口宽度: 400px
- 置顶显示
- 失焦自动隐藏

### 设置窗口
```
┌─────────────────────────────────┐
│  设置                           │
├─────────────────────────────────┤
│  笔记目录: [___________] [选择] │
│  快捷键:   [Ctrl+Alt+Q]  [修改] │
│  □ 开机自启动                    │
│  □ 输入后自动隐藏窗口            │
└─────────────────────────────────┘
```

## 目录结构

```
QuickNote/
├── QuickNote.sln
├── src/
│   └── QuickNote/
│       ├── QuickNote.csproj
│       ├── App.xaml / App.xaml.cs
│       ├── MainWindow.xaml / MainWindow.xaml.cs
│       ├── SettingsWindow.xaml / SettingsWindow.xaml.cs
│       ├── Services/
│       │   ├── HotkeyService.cs
│       │   ├── NoteService.cs
│       │   ├── ConfigService.cs
│       │   └── TrayService.cs
│       └── Models/
│           └── AppConfig.cs
```

## 配置文件格式

```json
{
  "noteDirectory": "C:\\Users\\xxx\\Documents\\QuickNote",
  "hotkey": {
    "modifiers": ["Ctrl", "Alt"],
    "key": "Q"
  },
  "autoStart": false,
  "autoHide": true,
  "windowPosition": {
    "x": 100,
    "y": 100
  }
}
```

## 笔记文件示例

```markdown
# 2026-05-09

- 14:30 今天要完成QuickNote工具开发
- 15:00 测试全局热键功能
- 16:25 修复窗口定位问题
```
