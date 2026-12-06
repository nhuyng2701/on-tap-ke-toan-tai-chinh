// Trình khởi chạy ứng dụng "Kế toán tài chính".
// Mở app\index.html trong cửa sổ ứng dụng riêng của Microsoft Edge (hoặc Chrome),
// dùng hồ sơ riêng tại %LOCALAPPDATA%\KeToanTaiChinhApp để lưu cài đặt, bài làm, điểm.
// Biên dịch: chạy build.bat (dùng csc.exe của .NET Framework có sẵn trên Windows).
using System;
using System.Diagnostics;
using System.IO;
using System.Windows.Forms;

[assembly: System.Reflection.AssemblyTitle("Kế toán tài chính - Ứng dụng học tập")]
[assembly: System.Reflection.AssemblyVersion("1.5.4.0")]
[assembly: System.Reflection.AssemblyFileVersion("1.5.4.0")]
[assembly: System.Reflection.AssemblyCompany("@nhuyng2701")]
[assembly: System.Reflection.AssemblyCopyright("© 2026 @nhuyng2701 – github.com/nhuyng2701")]
[assembly: System.Reflection.AssemblyProduct("Kế toán tài chính")]

static class Launcher
{
    [STAThread]
    static void Main()
    {
        string baseDir = AppDomain.CurrentDomain.BaseDirectory;
        string index = Path.Combine(baseDir, "app", "index.html");
        if (!File.Exists(index))
        {
            MessageBox.Show("Không tìm thấy thư mục 'app' cạnh file chạy.\n" + index, "Kế toán tài chính", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return;
        }

        string pf86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);
        string pf = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
        string local = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        string[] candidates = {
            Path.Combine(pf86, @"Microsoft\Edge\Application\msedge.exe"),
            Path.Combine(pf, @"Microsoft\Edge\Application\msedge.exe"),
            Path.Combine(pf, @"Google\Chrome\Application\chrome.exe"),
            Path.Combine(pf86, @"Google\Chrome\Application\chrome.exe"),
            Path.Combine(local, @"Google\Chrome\Application\chrome.exe")
        };

        string browser = null;
        foreach (string c in candidates) { if (File.Exists(c)) { browser = c; break; } }

        string url = new Uri(index).AbsoluteUri;
        if (browser == null)
        {
            Process.Start(index);
            return;
        }

        string profile = Path.Combine(local, "KeToanTaiChinhApp");
        Directory.CreateDirectory(profile);
        string args = "--app=\"" + url + "\" --user-data-dir=\"" + profile + "\" --window-size=1366,860 --no-first-run --no-default-browser-check";
        Process.Start(new ProcessStartInfo(browser, args) { UseShellExecute = false });
    }
}
