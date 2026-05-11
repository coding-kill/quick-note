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
        g.DrawString("N", new Font("Arial", 8, System.Drawing.FontStyle.Bold), Brushes.White, 3, 2);
        return Icon.FromHandle(bitmap.GetHicon());
    }

    public void ShowNotification(string title, string message, Forms.ToolTipIcon icon = Forms.ToolTipIcon.Info)
    {
        _notifyIcon?.ShowBalloonTip(3000, title, message, icon);
    }

    public void Dispose()
    {
        _notifyIcon?.Dispose();
    }
}
