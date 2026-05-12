using System;
using System.Diagnostics;
using System.IO;

namespace QuickNoteLauncher;

class Program
{
    static void Main(string[] args)
    {
        var appDir = AppContext.BaseDirectory;
        var frameworkPath = Path.Combine(appDir, "framework-dependent", "QuickNote.dll");
        var selfContainedPath = Path.Combine(appDir, "self-contained", "QuickNote.exe");

        // 检测是否安装了.NET 8 Desktop Runtime
        if (IsDotNet8DesktopRuntimeInstalled())
        {
            // 使用轻量版
            if (File.Exists(frameworkPath))
            {
                LaunchProcess("dotnet", $"\"{frameworkPath}\"", appDir);
                return;
            }
        }

        // 使用完整版
        if (File.Exists(selfContainedPath))
        {
            LaunchProcess(selfContainedPath, null, appDir);
        }
        else
        {
            Console.WriteLine("错误：找不到QuickNote程序文件");
            Console.ReadKey();
        }
    }

    static bool IsDotNet8DesktopRuntimeInstalled()
    {
        try
        {
            var process = new Process
            {
                StartInfo = new ProcessStartInfo
                {
                    FileName = "dotnet",
                    Arguments = "--list-runtimes",
                    RedirectStandardOutput = true,
                    UseShellExecute = false,
                    CreateNoWindow = true
                }
            };

            process.Start();
            var output = process.StandardOutput.ReadToEnd();
            process.WaitForExit();

            // 检查是否有.NET 8 Desktop Runtime
            return output.Contains("Microsoft.WindowsDesktop.App 8.");
        }
        catch
        {
            return false;
        }
    }

    static void LaunchProcess(string fileName, string? arguments, string workingDirectory)
    {
        try
        {
            var startInfo = new ProcessStartInfo
            {
                FileName = fileName,
                WorkingDirectory = workingDirectory,
                UseShellExecute = false
            };

            if (arguments != null)
            {
                startInfo.Arguments = arguments;
            }

            Process.Start(startInfo);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"启动失败：{ex.Message}");
            Console.ReadKey();
        }
    }
}
