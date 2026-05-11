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
