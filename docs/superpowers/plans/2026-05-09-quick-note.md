# 轻量随手记 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个Windows桌面小工具，通过全局快捷键快速记录笔记到按日期命名的Markdown文件。

**Architecture:** WPF单窗口应用，使用Win32 API注册全局热键，系统托盘常驻，配置存储在AppData，笔记存储在用户文档目录。

**Tech Stack:** C# / .NET 8 / WPF / Win32 API (P/Invoke)

---

## 文件结构

```
QuickNote/
├── QuickNote.sln
├── src/
│   └── QuickNote/
│       ├── QuickNote.csproj
│       ├── App.xaml
│       ├── App.xaml.cs
│       ├── MainWindow.xaml
│       ├── MainWindow.xaml.cs
│       ├── SettingsWindow.xaml
│       ├── SettingsWindow.xaml.cs
│       ├── Services/
│       │   ├── HotkeyService.cs      # 全局热键注册/注销
│       │   ├── NoteService.cs        # Markdown文件追加写入
│       │   ├── ConfigService.cs      # JSON配置读写
│       │   └── TrayService.cs        # 系统托盘图标和菜单
│       └── Models/
│           └── AppConfig.cs          # 配置数据模型
└── docs/
    └── superpowers/
        ├── specs/
        │   └── 2026-05-09-quick-note-design.md
        └── plans/
            └── 2026-05-09-quick-note.md
```

---

### Task 1: 创建项目结构和基础框架

**Files:**
- Create: `QuickNote/QuickNote.sln`
- Create: `QuickNote/src/QuickNote/QuickNote.csproj`
- Create: `QuickNote/src/QuickNote/App.xaml`
- Create: `QuickNote/src/QuickNote/App.xaml.cs`

- [ ] **Step 1: 创建解决方案和项目**

```bash
mkdir -p QuickNote/src/QuickNote
cd QuickNote
dotnet new sln -n QuickNote
cd src/QuickNote
dotnet new wpf -n QuickNote --framework net8.0
dotnet sln ../QuickNote.sln add QuickNote.csproj
```

- [ ] **Step 2: 验证项目创建**

```bash
cd QuickNote
dotnet build
```
Expected: Build succeeded

- [ ] **Step 3: Commit**

```bash
git add QuickNote/
git commit -m "feat: 初始化WPF项目结构"
```

---

### Task 2: 创建配置数据模型

**Files:**
- Create: `QuickNote/src/QuickNote/Models/AppConfig.cs`

- [ ] **Step 1: 创建AppConfig模型**

```csharp
namespace QuickNote.Models;

public class AppConfig
{
    public string NoteDirectory { get; set; } = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments),
        "QuickNote");
    
    public HotkeyConfig Hotkey { get; set; } = new()
    {
        Modifiers = new[] { "Ctrl", "Alt" },
        Key = "Q"
    };
    
    public bool AutoStart { get; set; } = false;
    public bool AutoHide { get; set; } = true;
    
    public WindowPosition? LastPosition { get; set; }
}

public class HotkeyConfig
{
    public string[] Modifiers { get; set; } = Array.Empty<string>();
    public string Key { get; set; } = string.Empty;
}

public class WindowPosition
{
    public double X { get; set; }
    public double Y { get; set; }
}
```

- [ ] **Step 2: Commit**

```bash
git add QuickNote/src/QuickNote/Models/AppConfig.cs
git commit -m "feat: 添加配置数据模型"
```

---

### Task 3: 实现配置服务

**Files:**
- Create: `QuickNote/src/QuickNote/Services/ConfigService.cs`

- [ ] **Step 1: 创建ConfigService**

```csharp
using System.IO;
using System.Text.Json;
using QuickNote.Models;

namespace QuickNote.Services;

public class ConfigService
{
    private static readonly string ConfigDir = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
        "QuickNote");
    
    private static readonly string ConfigPath = Path.Combine(ConfigDir, "config.json");
    
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };
    
    public AppConfig Load()
    {
        if (!File.Exists(ConfigPath))
            return new AppConfig();
        
        try
        {
            var json = File.ReadAllText(ConfigPath);
            return JsonSerializer.Deserialize<AppConfig>(json, JsonOptions) ?? new AppConfig();
        }
        catch
        {
            return new AppConfig();
        }
    }
    
    public void Save(AppConfig config)
    {
        Directory.CreateDirectory(ConfigDir);
        var json = JsonSerializer.Serialize(config, JsonOptions);
        File.WriteAllText(ConfigPath, json);
    }
}
```

- [ ] **Step 2: Commit**

```bash
git add QuickNote/src/QuickNote/Services/ConfigService.cs
git commit -m "feat: 实现配置读写服务"
```

---

### Task 4: 实现笔记写入服务

**Files:**
- Create: `QuickNote/src/QuickNote/Services/NoteService.cs`

- [ ] **Step 1: 创建NoteService**

```csharp
using System.IO;

namespace QuickNote.Services;

public class NoteService
{
    private readonly string _noteDirectory;
    
    public NoteService(string noteDirectory)
    {
        _noteDirectory = noteDirectory;
    }
    
    public void AppendNote(string content)
    {
        if (string.IsNullOrWhiteSpace(content))
            return;
        
        Directory.CreateDirectory(_noteDirectory);
        
        var today = DateTime.Now.ToString("yyyy-MM-dd");
        var filePath = Path.Combine(_noteDirectory, $"{today}.md");
        
        var time = DateTime.Now.ToString("HH:mm");
        var line = $"- {time} {content.Trim()}";
        
        var needHeader = !File.Exists(filePath) || new FileInfo(filePath).Length == 0;
        
        using var writer = new StreamWriter(filePath, append: true);
        
        if (needHeader)
        {
            writer.WriteLine($"# {today}");
            writer.WriteLine();
        }
        
        writer.WriteLine(line);
        writer.WriteLine();
    }
}
```

- [ ] **Step 2: Commit**

```bash
git add QuickNote/src/QuickNote/Services/NoteService.cs
git commit -m "feat: 实现笔记追加写入服务"
```

---

### Task 5: 实现全局热键服务

**Files:**
- Create: `QuickNote/src/QuickNote/Services/HotkeyService.cs`

- [ ] **Step 1: 创建HotkeyService**

```csharp
using System.Runtime.InteropServices;
using System.Windows;
using System.Windows.Interop;

namespace QuickNote.Services;

public class HotkeyService : IDisposable
{
    private const int WM_HOTKEY = 0x0312;
    private const int HOTKEY_ID = 9000;
    
    [DllImport("user32.dll")]
    private static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);
    
    [DllImport("user32.dll")]
    private static extern bool UnregisterHotKey(IntPtr hWnd, int id);
    
    private HwndSource? _source;
    private IntPtr _windowHandle;
    private Action? _onHotkeyPressed;
    
    // Modifier flags
    private const uint MOD_ALT = 0x0001;
    private const uint MOD_CONTROL = 0x0002;
    private const uint MOD_SHIFT = 0x0004;
    private const uint MOD_WIN = 0x0008;
    
    public bool Register(Window window, string[] modifiers, string key, Action onHotkeyPressed)
    {
        _onHotkeyPressed = onHotkeyPressed;
        _windowHandle = new WindowInteropHelper(window).Handle;
        _source = HwndSource.FromHwnd(_windowHandle);
        _source?.AddHook(HwndHook);
        
        uint modFlags = 0;
        foreach (var mod in modifiers)
        {
            modFlags |= mod.ToLower() switch
            {
                "alt" => MOD_ALT,
                "ctrl" or "control" => MOD_CONTROL,
                "shift" => MOD_SHIFT,
                "win" => MOD_WIN,
                _ => 0
            };
        }
        
        uint vk = (uint)Enum.Parse<System.Windows.Forms.Keys>(key, ignoreCase: true);
        
        return RegisterHotKey(_windowHandle, HOTKEY_ID, modFlags, vk);
    }
    
    private IntPtr HwndHook(IntPtr hwnd, int msg, IntPtr wParam, IntPtr lParam, ref bool handled)
    {
        if (msg == WM_HOTKEY && wParam.ToInt32() == HOTKEY_ID)
        {
            _onHotkeyPressed?.Invoke();
            handled = true;
        }
        return IntPtr.Zero;
    }
    
    public void Dispose()
    {
        _source?.RemoveHook(HwndHook);
        UnregisterHotKey(_windowHandle, HOTKEY_ID);
    }
}
```

- [ ] **Step 2: Commit**

```bash
git add QuickNote/src/QuickNote/Services/HotkeyService.cs
git commit -m "feat: 实现全局热键注册服务"
```

---

### Task 6: 实现系统托盘服务

**Files:**
- Create: `QuickNote/src/QuickNote/Services/TrayService.cs`

- [ ] **Step 1: 创建TrayService**

```csharp
using System.Drawing;
using System.Windows;
using Forms = System.Windows.Forms;

namespace QuickNote.Services;

public class TrayService : IDisposable
{
    private Forms.NotifyIcon? _notifyIcon;
    private Action? _onSettingsClick;
    private Action? _onExitClick;
    
    public void Initialize(Action onSettingsClick, Action onExitClick)
    {
        _onSettingsClick = onSettingsClick;
        _onExitClick = onExitClick;
        
        _notifyIcon = new Forms.NotifyIcon
        {
            Icon = CreateIcon(),
            Visible = true,
            Text = "QuickNote - 快速记录"
        };
        
        _notifyIcon.DoubleClick += (s, e) => _onSettingsClick?.Invoke();
        
        var contextMenu = new Forms.ContextMenuStrip();
        contextMenu.Items.Add("设置", null, (s, e) => _onSettingsClick?.Invoke());
        contextMenu.Items.Add("-");
        contextMenu.Items.Add("退出", null, (s, e) => _onExitClick?.Invoke());
        
        _notifyIcon.ContextMenuStrip = contextMenu;
    }
    
    private Icon CreateIcon()
    {
        var bitmap = new Bitmap(16, 16);
        using var g = Graphics.FromImage(bitmap);
        g.Clear(Color.Transparent);
        g.FillRectangle(Brushes.DodgerBlue, 2, 2, 12, 12);
        g.DrawString("N", new Font("Arial", 8, FontStyle.Bold), Brushes.White, 3, 2);
        return Icon.FromHandle(bitmap.GetHicon());
    }
    
    public void ShowNotification(string title, string message, ToolTipIcon icon = ToolTipIcon.Info)
    {
        _notifyIcon?.ShowBalloonTip(3000, title, message, icon);
    }
    
    public void Dispose()
    {
        _notifyIcon?.Dispose();
    }
}
```

- [ ] **Step 2: Commit**

```bash
git add QuickNote/src/QuickNote/Services/TrayService.cs
git commit -m "feat: 实现系统托盘服务"
```

---

### Task 7: 实现主输入窗口

**Files:**
- Create: `QuickNote/src/QuickNote/MainWindow.xaml`
- Create: `QuickNote/src/QuickNote/MainWindow.xaml.cs`

- [ ] **Step 1: 创建MainWindow XAML**

```xml
<Window x:Class="QuickNote.MainWindow"
        xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="QuickNote"
        Width="400"
        Height="60"
        WindowStyle="None"
        AllowsTransparency="True"
        Background="Transparent"
        Topmost="True"
        ShowInTaskbar="False"
        ResizeMode="NoResize"
        Loaded="Window_Loaded"
        Closing="Window_Closing"
        LocationChanged="Window_LocationChanged">
    
    <Border CornerRadius="8" Background="#2D2D2D" BorderBrush="#404040" BorderThickness="1">
        <Grid Margin="8">
            <Grid.ColumnDefinitions>
                <ColumnDefinition Width="*"/>
                <ColumnDefinition Width="Auto"/>
            </Grid.ColumnDefinitions>
            
            <TextBox x:Name="InputBox"
                     Grid.Column="0"
                     FontSize="14"
                     Padding="8,4"
                     Background="#1E1E1E"
                     Foreground="#FFFFFF"
                     BorderBrush="#404040"
                     VerticalContentAlignment="Center"
                     KeyDown="InputBox_KeyDown"/>
            
            <Button x:Name="SubmitButton"
                    Grid.Column="1"
                    Content="确定"
                    Margin="8,0,0,0"
                    Padding="12,4"
                    Click="SubmitButton_Click"
                    Background="#0078D4"
                    Foreground="White"
                    BorderThickness="0"/>
        </Grid>
    </Border>
</Window>
```

- [ ] **Step 2: 创建MainWindow代码**

```csharp
using System.Windows;
using System.Windows.Input;

namespace QuickNote;

public partial class MainWindow : Window
{
    private readonly Services.NoteService _noteService;
    private readonly Services.ConfigService _configService;
    private readonly Models.AppConfig _config;
    
    public MainWindow()
    {
        InitializeComponent();
        
        _configService = new Services.ConfigService();
        _config = _configService.Load();
        _noteService = new Services.NoteService(_config.NoteDirectory);
        
        // 恢复窗口位置
        if (_config.LastPosition != null)
        {
            Left = _config.LastPosition.X;
            Top = _config.LastPosition.Y;
        }
        else
        {
            // 默认居中
            Left = (SystemParameters.PrimaryScreenWidth - Width) / 2;
            Top = (SystemParameters.PrimaryScreenHeight - Height) / 2;
        }
    }
    
    private void Window_Loaded(object sender, RoutedEventArgs e)
    {
        InputBox.Focus();
    }
    
    private void Window_Closing(object sender, System.ComponentModel.CancelEventArgs e)
    {
        // 最小化而不是关闭
        e.Cancel = true;
        Hide();
    }
    
    private void Window_LocationChanged(object sender, EventArgs e)
    {
        _config.LastPosition = new Models.WindowPosition { X = Left, Y = Top };
        _configService.Save(_config);
    }
    
    private void InputBox_KeyDown(object sender, KeyEventArgs e)
    {
        if (e.Key == Key.Enter)
        {
            SaveNote();
        }
        else if (e.Key == Key.Escape)
        {
            Hide();
        }
    }
    
    private void SubmitButton_Click(object sender, RoutedEventArgs e)
    {
        SaveNote();
    }
    
    private void SaveNote()
    {
        var content = InputBox.Text;
        if (!string.IsNullOrWhiteSpace(content))
        {
            _noteService.AppendNote(content);
            InputBox.Clear();
            
            if (_config.AutoHide)
            {
                Hide();
            }
        }
    }
    
    public void Toggle()
    {
        if (IsVisible)
        {
            Hide();
        }
        else
        {
            Show();
            Activate();
            InputBox.Focus();
        }
    }
}
```

- [ ] **Step 3: Commit**

```bash
git add QuickNote/src/QuickNote/MainWindow.xaml QuickNote/src/QuickNote/MainWindow.xaml.cs
git commit -m "feat: 实现主输入窗口"
```

---

### Task 8: 实现设置窗口

**Files:**
- Create: `QuickNote/src/QuickNote/SettingsWindow.xaml`
- Create: `QuickNote/src/QuickNote/SettingsWindow.xaml.cs`

- [ ] **Step 1: 创建SettingsWindow XAML**

```xml
<Window x:Class="QuickNote.SettingsWindow"
        xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="设置"
        Width="450"
        Height="280"
        WindowStartupLocation="CenterScreen"
        ResizeMode="NoResize">
    
    <Grid Margin="16">
        <Grid.RowDefinitions>
            <RowDefinition Height="Auto"/>
            <RowDefinition Height="Auto"/>
            <RowDefinition Height="Auto"/>
            <RowDefinition Height="Auto"/>
            <RowDefinition Height="*"/>
            <RowDefinition Height="Auto"/>
        </Grid.RowDefinitions>
        
        <!-- 笔记目录 -->
        <Grid Grid.Row="0" Margin="0,0,0,12">
            <Grid.ColumnDefinitions>
                <ColumnDefinition Width="80"/>
                <ColumnDefinition Width="*"/>
                <ColumnDefinition Width="Auto"/>
            </Grid.ColumnDefinitions>
            
            <TextBlock Grid.Column="0" Text="笔记目录:" VerticalAlignment="Center"/>
            <TextBox x:Name="NoteDirectoryBox" Grid.Column="1" Margin="8,0"/>
            <Button Grid.Column="2" Content="选择" Click="BrowseButton_Click" Padding="12,4"/>
        </Grid>
        
        <!-- 快捷键 -->
        <Grid Grid.Row="1" Margin="0,0,0,12">
            <Grid.ColumnDefinitions>
                <ColumnDefinition Width="80"/>
                <ColumnDefinition Width="*"/>
                <ColumnDefinition Width="Auto"/>
            </Grid.ColumnDefinitions>
            
            <TextBlock Grid.Column="0" Text="快捷键:" VerticalAlignment="Center"/>
            <TextBox x:Name="HotkeyBox" Grid.Column="1" Margin="8,0" IsReadOnly="True"/>
            <Button Grid.Column="2" Content="修改" Click="ChangeHotkey_Click" Padding="12,4"/>
        </Grid>
        
        <!-- 开机自启动 -->
        <CheckBox x:Name="AutoStartCheckBox" Grid.Row="2" Content="开机自启动" Margin="0,0,0,8"/>
        
        <!-- 输入后自动隐藏 -->
        <CheckBox x:Name="AutoHideCheckBox" Grid.Row="3" Content="输入后自动隐藏窗口" Margin="0,0,0,16"/>
        
        <!-- 按钮 -->
        <StackPanel Grid.Row="5" Orientation="Horizontal" HorizontalAlignment="Right">
            <Button Content="确定" Click="OkButton_Click" Padding="20,6" Margin="0,0,8,0" IsDefault="True"/>
            <Button Content="取消" Click="CancelButton_Click" Padding="20,6" IsCancel="True"/>
        </StackPanel>
    </Grid>
</Window>
```

- [ ] **Step 2: 创建SettingsWindow代码**

```csharp
using System.Windows;
using System.Windows.Forms;
using QuickNote.Models;
using QuickNote.Services;

namespace QuickNote;

public partial class SettingsWindow : Window
{
    private readonly ConfigService _configService;
    private AppConfig _config;
    
    public SettingsWindow()
    {
        InitializeComponent();
        
        _configService = new ConfigService();
        _config = _configService.Load();
        
        LoadSettings();
    }
    
    private void LoadSettings()
    {
        NoteDirectoryBox.Text = _config.NoteDirectory;
        HotkeyBox.Text = string.Join(" + ", _config.Hotkey.Modifiers) + " + " + _config.Hotkey.Key;
        AutoStartCheckBox.IsChecked = _config.AutoStart;
        AutoHideCheckBox.IsChecked = _config.AutoHide;
    }
    
    private void BrowseButton_Click(object sender, RoutedEventArgs e)
    {
        using var dialog = new FolderBrowserDialog();
        dialog.SelectedPath = NoteDirectoryBox.Text;
        
        if (dialog.ShowDialog() == System.Windows.Forms.DialogResult.OK)
        {
            NoteDirectoryBox.Text = dialog.SelectedPath;
        }
    }
    
    private void ChangeHotkey_Click(object sender, RoutedEventArgs e)
    {
        System.Windows.MessageBox.Show("热键自定义功能开发中...", "提示", MessageBoxButton.OK, MessageBoxImage.Information);
    }
    
    private void OkButton_Click(object sender, RoutedEventArgs e)
    {
        _config.NoteDirectory = NoteDirectoryBox.Text;
        _config.AutoStart = AutoStartCheckBox.IsChecked ?? false;
        _config.AutoHide = AutoHideCheckBox.IsChecked ?? true;
        
        _configService.Save(_config);
        
        DialogResult = true;
        Close();
    }
    
    private void CancelButton_Click(object sender, RoutedEventArgs e)
    {
        DialogResult = false;
        Close();
    }
}
```

- [ ] **Step 3: Commit**

```bash
git add QuickNote/src/QuickNote/SettingsWindow.xaml QuickNote/src/QuickNote/SettingsWindow.xaml.cs
git commit -m "feat: 实现设置窗口"
```

---

### Task 9: 实现应用主入口和集成

**Files:**
- Modify: `QuickNote/src/QuickNote/App.xaml`
- Modify: `QuickNote/src/QuickNote/App.xaml.cs`

- [ ] **Step 1: 更新App.xaml**

```xml
<Application x:Class="QuickNote.App"
             xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
             xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
             ShutdownMode="OnExplicitShutdown">
    <Application.Resources>
    </Application.Resources>
</Application>
```

- [ ] **Step 2: 更新App.xaml.cs**

```csharp
using System.Windows;
using QuickNote.Services;

namespace QuickNote;

public partial class App : Application
{
    private MainWindow? _mainWindow;
    private HotkeyService? _hotkeyService;
    private TrayService? _trayService;
    private ConfigService? _configService;
    private Models.AppConfig? _config;
    
    protected override void OnStartup(StartupEventArgs e)
    {
        base.OnStartup(e);
        
        _configService = new ConfigService();
        _config = _configService.Load();
        
        // 初始化托盘
        _trayService = new TrayService();
        _trayService.Initialize(ShowSettings, ExitApp);
        
        // 初始化主窗口
        _mainWindow = new MainWindow();
        
        // 注册全局热键
        _hotkeyService = new HotkeyService();
        var registered = _hotkeyService.Register(
            _mainWindow,
            _config.Hotkey.Modifiers,
            _config.Hotkey.Key,
            () => _mainWindow?.Toggle()
        );
        
        if (!registered)
        {
            _trayService.ShowNotification(
                "QuickNote",
                "快捷键注册失败，可能与其他程序冲突",
                System.Windows.Forms.ToolTipIcon.Warning);
        }
    }
    
    private void ShowSettings()
    {
        var settingsWindow = new SettingsWindow();
        settingsWindow.ShowDialog();
        
        // 重新加载配置
        _config = _configService?.Load();
    }
    
    private void ExitApp()
    {
        _hotkeyService?.Dispose();
        _trayService?.Dispose();
        Shutdown();
    }
}
```

- [ ] **Step 3: 添加Windows Forms引用**

在 `QuickNote.csproj` 中添加：
```xml
<ItemGroup>
    <Reference Include="System.Windows.Forms" />
    <UseWindowsForms>true</UseWindowsForms>
</ItemGroup>
```

- [ ] **Step 4: 构建并测试**

```bash
cd QuickNote
dotnet build
dotnet run --project src/QuickNote
```

- [ ] **Step 5: Commit**

```bash
git add QuickNote/src/QuickNote/App.xaml QuickNote/src/QuickNote/App.xaml.cs QuickNote/src/QuickNote/QuickNote.csproj
git commit -m "feat: 完成应用集成，实现系统托盘和全局热键"
```

---

### Task 10: 最终构建和打包配置

**Files:**
- Modify: `QuickNote/src/QuickNote/QuickNote.csproj`

- [ ] **Step 1: 配置发布选项**

```xml
<PropertyGroup>
    <OutputType>WinExe</OutputType>
    <TargetFramework>net8.0-windows</TargetFramework>
    <UseWPF>true</UseWPF>
    <UseWindowsForms>true</UseWindowsForms>
    <ApplicationIcon>app.ico</ApplicationIcon>
    <AssemblyName>QuickNote</AssemblyName>
    <RootNamespace>QuickNote</RootNamespace>
    <Version>1.0.0</Version>
    <Authors>QuickNote</Authors>
    <Description>轻量随手记</Description>
</PropertyGroup>
```

- [ ] **Step 2: 发布单文件版本**

```bash
cd QuickNote
dotnet publish src/QuickNote -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true -o publish
```

- [ ] **Step 3: 验证发布产物**

```bash
ls -la QuickNote/publish/
```
Expected: QuickNote.exe 及相关文件

- [ ] **Step 4: Commit**

```bash
git add QuickNote/src/QuickNote/QuickNote.csproj
git commit -m "feat: 配置发布选项，支持单文件打包"
```

---

## 测试清单

- [ ] 应用启动后显示托盘图标
- [ ] 按下 Ctrl+Alt+Q 弹出输入窗口
- [ ] 输入内容后回车/点击确定，内容追加到当天日期.md文件
- [ ] 窗口位置在下次启动时恢复
- [ ] 右键托盘图标显示菜单
- [ ] 设置窗口可配置笔记目录
- [ ] 应用可通过托盘菜单退出
