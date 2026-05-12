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
