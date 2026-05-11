using System.Windows;
using System.Windows.Input;

namespace QuickNote;

public partial class MainWindow : Window
{
    private Services.NoteService _noteService;
    private Services.ConfigService _configService;
    private Models.AppConfig _config;

    public MainWindow(Services.ConfigService configService, Models.AppConfig config)
    {
        InitializeComponent();

        _configService = configService;
        _config = config;
        _noteService = new Services.NoteService(_config.NoteDirectory);

        RestoreWindowPosition();
    }

    private void RestoreWindowPosition()
    {
        if (_config.LastPosition != null)
        {
            Left = _config.LastPosition.X;
            Top = _config.LastPosition.Y;
        }
        else
        {
            Left = (SystemParameters.PrimaryScreenWidth - Width) / 2;
            Top = (SystemParameters.PrimaryScreenHeight - Height) / 2;
        }
    }

    public void ReloadConfig()
    {
        _config = _configService.Load();
        _noteService = new Services.NoteService(_config.NoteDirectory);
    }

    private void Window_Loaded(object sender, RoutedEventArgs e)
    {
        InputBox.Focus();
    }

    private void Window_Closing(object sender, System.ComponentModel.CancelEventArgs e)
    {
        // 保存窗口位置
        _config.LastPosition = new Models.WindowPosition { X = Left, Y = Top };
        _configService.Save(_config);

        // 最小化而不是关闭
        e.Cancel = true;
        Hide();
    }

    private void InputBox_KeyDown(object sender, System.Windows.Input.KeyEventArgs e)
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
