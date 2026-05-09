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
