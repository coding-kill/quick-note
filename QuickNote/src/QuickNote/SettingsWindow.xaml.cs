using System.Windows;
using Microsoft.Win32;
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
        using var dialog = new System.Windows.Forms.FolderBrowserDialog();
        dialog.SelectedPath = NoteDirectoryBox.Text;

        if (dialog.ShowDialog() == System.Windows.Forms.DialogResult.OK)

        {
            NoteDirectoryBox.Text = dialog.SelectedPath;
        }
    }

    private bool _isRecordingHotkey = false;
    private string[] _currentModifiers = Array.Empty<string>();
    private string _currentKey = "";

    private void ChangeHotkey_Click(object sender, RoutedEventArgs e)
    {
        StartRecording();
    }

    private void StartRecording()
    {
        _isRecordingHotkey = true;
        _currentModifiers = Array.Empty<string>();
        _currentKey = "";
        HotkeyBox.Text = "请按下快捷键...";
        HotkeyBox.Focus();
    }

    private void StopRecording()
    {
        _isRecordingHotkey = false;

        if (!string.IsNullOrEmpty(_currentKey))
        {
            var modifiers = new List<string>();
            if (_currentModifiers.Contains("Ctrl")) modifiers.Add("Ctrl");
            if (_currentModifiers.Contains("Alt")) modifiers.Add("Alt");
            if (_currentModifiers.Contains("Shift")) modifiers.Add("Shift");
            if (_currentModifiers.Contains("Win")) modifiers.Add("Win");

            _config.Hotkey.Modifiers = modifiers.ToArray();
            _config.Hotkey.Key = _currentKey;
            HotkeyBox.Text = string.Join(" + ", modifiers) + " + " + _currentKey;
        }
        else
        {
            HotkeyBox.Text = string.Join(" + ", _config.Hotkey.Modifiers) + " + " + _config.Hotkey.Key;
        }
    }

    private void HotkeyBox_PreviewKeyDown(object sender, System.Windows.Input.KeyEventArgs e)
    {
        if (!_isRecordingHotkey) return;

        e.Handled = true;

        // 获取修饰键
        var modifiers = new List<string>();
        if (System.Windows.Input.Keyboard.IsKeyDown(System.Windows.Input.Key.LeftCtrl) ||
            System.Windows.Input.Keyboard.IsKeyDown(System.Windows.Input.Key.RightCtrl))
            modifiers.Add("Ctrl");
        if (System.Windows.Input.Keyboard.IsKeyDown(System.Windows.Input.Key.LeftAlt) ||
            System.Windows.Input.Keyboard.IsKeyDown(System.Windows.Input.Key.RightAlt))
            modifiers.Add("Alt");
        if (System.Windows.Input.Keyboard.IsKeyDown(System.Windows.Input.Key.LeftShift) ||
            System.Windows.Input.Keyboard.IsKeyDown(System.Windows.Input.Key.RightShift))
            modifiers.Add("Shift");
        if (System.Windows.Input.Keyboard.IsKeyDown(System.Windows.Input.Key.LWin) ||
            System.Windows.Input.Keyboard.IsKeyDown(System.Windows.Input.Key.RWin))
            modifiers.Add("Win");

        _currentModifiers = modifiers.ToArray();

        // 忽略单独的修饰键
        var key = e.Key;
        if (key == System.Windows.Input.Key.LeftCtrl || key == System.Windows.Input.Key.RightCtrl ||
            key == System.Windows.Input.Key.LeftAlt || key == System.Windows.Input.Key.RightAlt ||
            key == System.Windows.Input.Key.LeftShift || key == System.Windows.Input.Key.RightShift ||
            key == System.Windows.Input.Key.LWin || key == System.Windows.Input.Key.RWin)
        {
            HotkeyBox.Text = string.Join(" + ", modifiers) + " + ...";
            return;
        }

        // 记录按键
        _currentKey = key.ToString();
        StopRecording();
    }

    private void HotkeyBox_GotFocus(object sender, RoutedEventArgs e)
    {
        if (!_isRecordingHotkey)
        {
            StartRecording();
        }
    }

    private void HotkeyBox_LostFocus(object sender, RoutedEventArgs e)
    {
        if (_isRecordingHotkey)
        {
            StopRecording();
        }
    }

    private void OkButton_Click(object sender, RoutedEventArgs e)
    {
        _config.NoteDirectory = NoteDirectoryBox.Text;
        _config.AutoStart = AutoStartCheckBox.IsChecked ?? false;
        _config.AutoHide = AutoHideCheckBox.IsChecked ?? true;

        _configService.Save(_config);

        // 写入/删除开机自启动注册表
        if (_config.AutoStart)
        {
            using var key = Registry.CurrentUser.OpenSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\Run", true);
            var exePath = System.Diagnostics.Process.GetCurrentProcess().MainModule?.FileName ?? "";
            key?.SetValue("QuickNote", exePath);
        }
        else
        {
            using var key = Registry.CurrentUser.OpenSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\Run", true);
            key?.DeleteValue("QuickNote", false);
        }

        DialogResult = true;
        Close();
    }

    private void CancelButton_Click(object sender, RoutedEventArgs e)
    {
        DialogResult = false;
        Close();
    }
}
