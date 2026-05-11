using System.Drawing;
using System.Runtime.InteropServices;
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
        using var bitmap = new Bitmap(16, 16);
        using var g = Graphics.FromImage(bitmap);
        g.Clear(Color.Transparent);
        g.FillRectangle(Brushes.DodgerBlue, 2, 2, 12, 12);
        g.DrawString("N", new System.Drawing.Font("Arial", 8, System.Drawing.FontStyle.Bold), Brushes.White, 3, 2);
        var hIcon = bitmap.GetHicon();
        var icon = Icon.FromHandle(hIcon);
        var clonedIcon = (Icon)icon.Clone();
        DestroyIcon(hIcon);
        return clonedIcon;
    }

    [DllImport("user32.dll")]
    private static extern bool DestroyIcon(IntPtr handle);

    public void ShowNotification(string title, string message, Forms.ToolTipIcon icon = Forms.ToolTipIcon.Info)
    {
        _notifyIcon?.ShowBalloonTip(3000, title, message, icon);
    }

    public void Dispose()
    {
        if (_notifyIcon != null)
        {
            _notifyIcon.Visible = false;
            _notifyIcon.Dispose();
        }
    }
}
