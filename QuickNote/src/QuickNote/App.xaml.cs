using System.Threading;
using System.Windows;
using QuickNote.Services;

namespace QuickNote;

public partial class App : System.Windows.Application
{
    private MainWindow? _mainWindow;
    private HotkeyService? _hotkeyService;
    private TrayService? _trayService;
    private ConfigService? _configService;
    private Models.AppConfig? _config;
    private Mutex? _mutex;

    protected override void OnStartup(StartupEventArgs e)
    {
        _mutex = new Mutex(true, "QuickNote_SingleInstance", out bool isNewInstance);
        if (!isNewInstance)
        {
            Shutdown();
            return;
        }

        base.OnStartup(e);

        _configService = new ConfigService();
        _config = _configService.Load();

        // 初始化托盘
        _trayService = new TrayService();
        _trayService.Initialize(ShowSettings, ExitApp);

        // 初始化主窗口
        _mainWindow = new MainWindow(_configService, _config);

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

        // 重新加载配置并同步到主窗口
        _config = _configService?.Load();
        _mainWindow?.ReloadConfig();

        // 重新注册热键
        _hotkeyService?.Dispose();
        _hotkeyService = new HotkeyService();
        var registered = _hotkeyService.Register(
            _mainWindow!,
            _config!.Hotkey.Modifiers,
            _config.Hotkey.Key,
            () => _mainWindow?.Toggle()
        );

        if (!registered)
        {
            _trayService?.ShowNotification(
                "QuickNote",
                "快捷键注册失败，可能与其他程序冲突",
                System.Windows.Forms.ToolTipIcon.Warning);
        }
    }

    protected override void OnExit(ExitEventArgs e)
    {
        _mutex?.ReleaseMutex();
        base.OnExit(e);
    }

    private void ExitApp()
    {
        _hotkeyService?.Dispose();
        _trayService?.Dispose();
        Shutdown();
    }
}
