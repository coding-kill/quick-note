# QuickNote - 轻量随手记

<div align="center">

![QuickNote](src/QuickNote/app.ico)

一个轻量级的Windows桌面随手记工具，通过全局快捷键快速记录想法到Markdown文件。

[![.NET 8](https://img.shields.io/badge/.NET-8-purple)](https://dotnet.microsoft.com/)
[![Platform](https://img.shields.io/badge/Platform-Windows-blue)]()
[![License](https://img.shields.io/badge/License-MIT-green)](#license)

</div>

---

## 功能特性

- **全局快捷键** - 随时随地一键唤起记录窗口
- **系统托盘常驻** - 最小化到托盘，不占用任务栏
- **按日期自动归档** - 每天的笔记自动保存为独立Markdown文件
- **Obsidian兼容** - 笔记格式完美兼容Obsidian等Markdown编辑器
- **智能启动** - 自动检测.NET运行时，选择最优启动方式
- **自定义配置** - 支持自定义笔记目录、快捷键、开机自启等

---

## 界面预览

### 输入窗口
```
┌─────────────────────────────────┐
│  [输入内容...]            [确定] │
└─────────────────────────────────┘
```

### 设置窗口
```
┌─────────────────────────────────┐
│  设置                           │
├─────────────────────────────────┤
│  笔记目录: [___________] [选择] │
│  快捷键:   [Ctrl+Alt+Q]  [录制] │
│  □ 开机自启动                    │
│  □ 输入后自动隐藏窗口            │
│                         [确定]  │
└─────────────────────────────────┘
```

### 系统托盘菜单
```
┌──────────────┐
│  设置        │
├──────────────┤
│  退出        │
└──────────────┘
```

---

## 快速开始

### 方式一：直接运行（推荐）

1. 从 [Releases](https://github.com/yourusername/QuickNote/releases) 下载最新版本
2. 解压到任意目录
3. 运行 `QuickNote.exe`
4. 按 `Ctrl+Alt+Q` 开始记录

### 方式二：从源码构建

```bash
# 克隆仓库
git clone https://github.com/yourusername/QuickNote.git
cd QuickNote

# 构建并运行
dotnet build
dotnet run --project src/QuickNote
```

### 方式三：发布为单文件

```bash
# 运行发布脚本
./publish.bat

# 或手动发布
dotnet publish src/QuickNote -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true -o publish
```

---

## 使用说明

### 基本操作

| 操作 | 方法 |
|------|------|
| 打开记录窗口 | 按 `Ctrl+Alt+Q`（默认） |
| 保存笔记 | 输入内容后按 `Enter` 或点击"确定" |
| 隐藏窗口 | 按 `Escape` 或点击窗口外部 |
| 打开设置 | 右键托盘图标 → 设置 |
| 退出程序 | 右键托盘图标 → 退出 |

### 笔记格式

笔记自动保存为Markdown格式，文件名按日期命名：

```
Documents/QuickNote/
├── 2026-05-12.md
├── 2026-05-13.md
└── 2026-05-14.md
```

每个文件内容示例：

```markdown
# 2026-05-12

- 09:30 今天要完成QuickNote的开发
- 10:15 测试全局热键功能
- 14:20 修复了窗口定位问题
- 16:45 准备发布第一个版本

```

---

## 配置说明

### 配置文件位置

```
%AppData%/QuickNote/config.json
```

### 配置项说明

```json
{
  "noteDirectory": "C:\\Users\\xxx\\Documents\\QuickNote",
  "hotkey": {
    "modifiers": ["Ctrl", "Alt"],
    "key": "Q"
  },
  "autoStart": false,
  "autoHide": true,
  "lastPosition": {
    "x": 100,
    "y": 100
  }
}
```

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `noteDirectory` | string | `Documents/QuickNote` | 笔记保存目录 |
| `hotkey.modifiers` | string[] | `["Ctrl", "Alt"]` | 修饰键组合 |
| `hotkey.key` | string | `"Q"` | 触发按键 |
| `autoStart` | bool | `false` | 开机自启动 |
| `autoHide` | bool | `true` | 保存后自动隐藏窗口 |
| `lastPosition` | object | `null` | 上次窗口位置 |

### 支持的修饰键

- `Ctrl`
- `Alt`
- `Shift`
- `Win`

### 支持的按键

所有标准键盘按键，如：`A-Z`, `0-9`, `F1-F12`, `Space`, `Enter` 等。

---

## 项目结构

```
QuickNote/
├── README.md                          # 项目说明
├── LICENSE                            # 开源协议
├── .gitignore                         # Git忽略规则
├── publish.bat                        # 发布脚本
│
├── src/
│   ├── QuickNote/                     # 主程序
│   │   ├── App.xaml                   # 应用入口
│   │   ├── App.xaml.cs
│   │   ├── MainWindow.xaml            # 主输入窗口
│   │   ├── MainWindow.xaml.cs
│   │   ├── SettingsWindow.xaml        # 设置窗口
│   │   ├── SettingsWindow.xaml.cs
│   │   ├── Services/
│   │   │   ├── ConfigService.cs       # 配置服务
│   │   │   ├── HotkeyService.cs       # 全局热键服务
│   │   │   ├── NoteService.cs         # 笔记写入服务
│   │   │   └── TrayService.cs         # 系统托盘服务
│   │   └── Models/
│   │       └── AppConfig.cs           # 配置数据模型
│   │
│   └── QuickNoteLauncher/             # 启动器
│       ├── Program.cs                 # 启动器逻辑
│       └── QuickNoteLauncher.csproj
│
├── docs/
│   └── superpowers/
│       ├── specs/                     # 设计文档
│       └── plans/                     # 实现计划
│
└── publish/                           # 发布产物
    ├── QuickNote.exe                  # 启动器
    ├── framework-dependent/           # 轻量版
    └── self-contained/                # 完整版
```

---

## 技术架构

### 技术栈

- **语言**: C# 12
- **框架**: .NET 8 + WPF
- **UI**: Windows Presentation Foundation
- **系统API**: Win32 P/Invoke (RegisterHotKey, UnregisterHotKey)

### 核心模块

```
┌─────────────────────────────────────────────────────────┐
│                      App.xaml.cs                        │
│                    (应用主入口)                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │ MainWindow  │  │SettingsWin  │  │ TrayService │    │
│  │  (输入窗口)  │  │  (设置窗口)  │  │  (系统托盘)  │    │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘    │
│         │                │                │            │
│         ▼                ▼                ▼            │
│  ┌─────────────────────────────────────────────────┐  │
│  │                 Services层                       │  │
│  ├─────────────┬─────────────┬─────────────────────┤  │
│  │NoteService  │ConfigService│   HotkeyService     │  │
│  │ (笔记写入)   │ (配置管理)   │   (全局热键)        │  │
│  └─────────────┴─────────────┴─────────────────────┘  │
│                          │                             │
│                          ▼                             │
│  ┌─────────────────────────────────────────────────┐  │
│  │                 Models层                         │  │
│  │              AppConfig (配置模型)                  │  │
│  └─────────────────────────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 启动流程

```
┌──────────────────┐
│   QuickNote.exe  │  ← 启动器
│   (34MB)         │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐     ┌─────────────────────┐
│ 检测.NET 8运行时  │────▶│ 已安装？             │
└──────────────────┘     └──────────┬──────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    ▼                               ▼
          ┌─────────────────┐             ┌─────────────────┐
          │  轻量版启动      │             │  完整版启动      │
          │  (179KB)        │             │  (147MB)        │
          │  内存: 30-40MB  │             │  内存: 80MB     │
          └─────────────────┘             └─────────────────┘
```

---

## 开发指南

### 环境要求

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Visual Studio 2022](https://visualstudio.microsoft.com/) 或 [VS Code](https://code.visualstudio.com/)
- Windows 10/11

### 构建项目

```bash
# 还原依赖
dotnet restore

# 构建
dotnet build

# 运行
dotnet run --project src/QuickNote
```

### 发布

```bash
# 方式一：运行发布脚本
./publish.bat

# 方式二：手动发布

# 轻量版 (需要.NET运行时)
dotnet publish src/QuickNote -c Release -r win-x64 --no-self-contained -o publish/framework-dependent

# 完整版 (自包含)
dotnet publish src/QuickNote -c Release -r win-x64 --self-contained -p:PublishSingleFile=true -o publish/self-contained

# 启动器
dotnet publish src/QuickNoteLauncher -c Release -o publish
```

### 代码规范

- 使用文件作用域命名空间 (`namespace QuickNote;`)
- 遵循C#命名规范 (PascalCase)
- 使用可空引用类型
- 保持代码简洁，避免过度注释

---

## 常见问题

### Q: 快捷键没有反应怎么办？

A: 可能与其他程序快捷键冲突。右键托盘图标 → 设置 → 重新录制快捷键。

### Q: 笔记保存在哪里？

A: 默认保存在 `文档/QuickNote/` 目录，可在设置中修改。

### Q: 如何设置开机自启？

A: 右键托盘图标 → 设置 → 勾选"开机自启动"。

### Q: 支持多显示器吗？

A: 支持。窗口位置会自动记忆，下次启动时恢复到上次位置。

### Q: 如何完全卸载？

A:
1. 右键托盘图标 → 退出
2. 删除程序目录
3. 删除配置目录：`%AppData%/QuickNote/`
4. 删除笔记目录（可选）：`文档/QuickNote/`

---

## 更新日志

### v1.0.0 (2026-05-12)

- 初始发布
- 全局快捷键支持
- 系统托盘常驻
- 按日期自动归档笔记
- 自定义快捷键录制
- 开机自启动支持
- 智能启动器（自动检测.NET运行时）

---

## 贡献指南

欢迎贡献代码、报告问题或提出建议！

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/xxx`)
3. 提交更改 (`git commit -m 'feat: add xxx'`)
4. 推送到分支 (`git push origin feature/xxx`)
5. 创建 Pull Request

### 提交规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新功能
- `fix:` 修复bug
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 重构
- `test:` 测试相关
- `chore:` 构建/工具相关

---

## 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。

---

## 致谢

- [WPF](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/) - UI框架
- [.NET](https://dotnet.microsoft.com/) - 运行时
- [Windows Forms](https://learn.microsoft.com/en-us/dotnet/desktop/winforms/) - 系统托盘支持

---

<div align="center">

**如果觉得有用，请给个 Star 支持一下！**

</div>
