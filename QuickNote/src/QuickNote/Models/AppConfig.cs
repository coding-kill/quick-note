using System.IO;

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
