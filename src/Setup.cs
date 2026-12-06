// Trình cài đặt "Kế toán tài chính": một file .exe chứa sẵn toàn bộ ứng dụng (payload.zip nhúng bên trong).
// Người dùng chọn thư mục cài đặt, tick tạo shortcut Desktop / Start Menu, rồi bấm Cài đặt.
// Không cần quyền quản trị (mặc định cài vào %LOCALAPPDATA%\Programs). Biên dịch bằng build-setup.ps1.
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("Cài đặt Kế toán tài chính")]
[assembly: AssemblyVersion("1.6.0.0")]
[assembly: AssemblyFileVersion("1.6.0.0")]
[assembly: AssemblyCompany("@nhuyng2701")]
[assembly: AssemblyCopyright("© 2026 @nhuyng2701 – github.com/nhuyng2701")]
[assembly: AssemblyProduct("Kế toán tài chính")]

static class Setup
{
    const string AppName = "Kế toán tài chính";
    const string ShortcutName = "Ke toan tai chinh.lnk";
    const string RegKey = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\KeToanTaiChinh";

    [STAThread]
    static int Main(string[] args)
    {
        // Cài im lặng (cho quản trị viên/kiểm thử): /S [/D=thư mục] [/NODESKTOP] [/NOSTARTMENU]
        if (Array.Exists(args, a => a.Equals("/S", StringComparison.OrdinalIgnoreCase)))
        {
            string dir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Programs\KeToanTaiChinh");
            foreach (string a in args) if (a.StartsWith("/D=", StringComparison.OrdinalIgnoreCase)) dir = a.Substring(3).Trim('"');
            try
            {
                dir = Path.GetFullPath(dir).TrimEnd('\\');
                if (!Path.GetFileName(dir).Equals("KeToanTaiChinh", StringComparison.OrdinalIgnoreCase)) dir = Path.Combine(dir, "KeToanTaiChinh");
                SetupForm.Extract(dir, (s, p) => { });
                string exe = Path.Combine(dir, "KeToanTaiChinh.exe");
                string desktopLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), ShortcutName);
                string startLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), ShortcutName);
                bool wd = !Array.Exists(args, a => a.Equals("/NODESKTOP", StringComparison.OrdinalIgnoreCase));
                bool ws = !Array.Exists(args, a => a.Equals("/NOSTARTMENU", StringComparison.OrdinalIgnoreCase));
                if (wd) SetupForm.MakeShortcut(desktopLnk, exe);
                if (ws) SetupForm.MakeShortcut(startLnk, exe);
                SetupForm.WriteUninstaller(dir, wd ? desktopLnk : null, ws ? startLnk : null, Assembly.GetExecutingAssembly().GetName().Version.ToString(3));
                return 0;
            }
            catch { return 1; }
        }
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new SetupForm());
        return 0;
    }

    class SetupForm : Form
    {
        TextBox dirBox; CheckBox desk, start, run; Button installBtn, browseBtn, cancelBtn; ProgressBar bar; Label status;
        string version = Assembly.GetExecutingAssembly().GetName().Version.ToString(3);

        public SetupForm()
        {
            Text = "Cài đặt " + AppName + " v" + version;
            FormBorderStyle = FormBorderStyle.FixedDialog; MaximizeBox = false; StartPosition = FormStartPosition.CenterScreen;
            Font = new Font("Segoe UI", 9.5f); ClientSize = new Size(560, 330); BackColor = Color.White;

            var head = new Panel { Dock = DockStyle.Top, Height = 72, BackColor = Color.FromArgb(27, 110, 120) };
            head.Controls.Add(new Label { Text = AppName, ForeColor = Color.White, Font = new Font("Segoe UI Semibold", 15f), AutoSize = true, Location = new Point(18, 10) });
            head.Controls.Add(new Label { Text = "Ôn tập IFRS · Chuẩn mực VN · phiên bản " + version, ForeColor = Color.FromArgb(220, 240, 240), AutoSize = true, Location = new Point(20, 44) });
            Controls.Add(head);

            Controls.Add(new Label { Text = "Thư mục cài đặt:", AutoSize = true, Location = new Point(20, 90) });
            dirBox = new TextBox { Location = new Point(20, 113), Width = 420, Text = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Programs\KeToanTaiChinh") };
            string prev = Registry.CurrentUser.OpenSubKey(RegKey) == null ? null : Registry.CurrentUser.OpenSubKey(RegKey).GetValue("InstallLocation") as string;
            if (!string.IsNullOrEmpty(prev)) dirBox.Text = prev; // cập nhật bản mới vào đúng chỗ đã cài
            browseBtn = new Button { Text = "Chọn…", Location = new Point(450, 111), Width = 90, Height = 28 };
            browseBtn.Click += delegate {
                using (var d = new FolderBrowserDialog { Description = "Chọn thư mục để cài đặt " + AppName + " (ứng dụng sẽ được đặt trong thư mục con KeToanTaiChinh)", ShowNewFolderButton = true })
                    if (d.ShowDialog(this) == DialogResult.OK)
                        dirBox.Text = Path.GetFileName(d.SelectedPath.TrimEnd('\\')).Equals("KeToanTaiChinh", StringComparison.OrdinalIgnoreCase) ? d.SelectedPath : Path.Combine(d.SelectedPath, "KeToanTaiChinh");
            };
            Controls.Add(dirBox); Controls.Add(browseBtn);

            desk = new CheckBox { Text = "Tạo shortcut trên Desktop", Checked = true, AutoSize = true, Location = new Point(20, 152) };
            start = new CheckBox { Text = "Tạo shortcut trong Start Menu", Checked = true, AutoSize = true, Location = new Point(20, 178) };
            run = new CheckBox { Text = "Mở ứng dụng sau khi cài đặt xong", Checked = true, AutoSize = true, Location = new Point(20, 204) };
            Controls.Add(desk); Controls.Add(start); Controls.Add(run);

            bar = new ProgressBar { Location = new Point(20, 240), Width = 520, Height = 16 };
            status = new Label { Text = "Không cần quyền quản trị. Điểm, bài làm, API key được giữ nguyên khi cập nhật.", AutoSize = false, Width = 520, Height = 20, Location = new Point(20, 260), ForeColor = Color.DimGray };
            Controls.Add(bar); Controls.Add(status);

            installBtn = new Button { Text = "Cài đặt", Location = new Point(340, 288), Width = 100, Height = 30, BackColor = Color.FromArgb(27, 110, 120), ForeColor = Color.White, FlatStyle = FlatStyle.Flat };
            cancelBtn = new Button { Text = "Hủy", Location = new Point(450, 288), Width = 90, Height = 30 };
            installBtn.Click += delegate { Install(); };
            cancelBtn.Click += delegate { Close(); };
            Controls.Add(installBtn); Controls.Add(cancelBtn);
            AcceptButton = installBtn; CancelButton = cancelBtn;
        }

        void Install()
        {
            string dir = dirBox.Text.Trim();
            if (dir.Length == 0) { MessageBox.Show(this, "Hãy chọn thư mục cài đặt.", Text); return; }
            try { dir = Path.GetFullPath(dir).TrimEnd('\\'); } catch { MessageBox.Show(this, "Đường dẫn thư mục không hợp lệ.", Text); return; }
            // Luôn cài vào thư mục con riêng "KeToanTaiChinh" để khi gỡ cài đặt không xóa nhầm thư mục của người dùng
            if (!Path.GetFileName(dir).Equals("KeToanTaiChinh", StringComparison.OrdinalIgnoreCase)) dir = Path.Combine(dir, "KeToanTaiChinh");
            dirBox.Text = dir;
            foreach (Control c in Controls) if (c is Button || c is CheckBox || c is TextBox) c.Enabled = false;
            bool wantDesk = desk.Checked, wantStart = start.Checked, wantRun = run.Checked;
            var t = new Thread(() => {
                try
                {
                    Extract(dir, Say);
                    string exe = Path.Combine(dir, "KeToanTaiChinh.exe");
                    Say("Đang tạo shortcut…", -1);
                    string desktopLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), ShortcutName);
                    string startLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), ShortcutName);
                    if (wantDesk) MakeShortcut(desktopLnk, exe);
                    if (wantStart) MakeShortcut(startLnk, exe);
                    WriteUninstaller(dir, wantDesk ? desktopLnk : null, wantStart ? startLnk : null, version);
                    Say("Đã cài đặt xong vào " + dir, 100);
                    Invoke((MethodInvoker)delegate {
                        if (wantRun) Process.Start(new ProcessStartInfo(exe) { WorkingDirectory = dir });
                        MessageBox.Show(this, "Đã cài đặt " + AppName + " v" + version + ".\n\nThư mục: " + dir +
                            (wantDesk ? "\nShortcut \"Ke toan tai chinh\" đã có trên Desktop." : "") +
                            "\n\nGỡ cài đặt: Settings → Apps → " + AppName + ".", Text, MessageBoxButtons.OK, MessageBoxIcon.Information);
                        Close();
                    });
                }
                catch (Exception ex)
                {
                    Invoke((MethodInvoker)delegate {
                        MessageBox.Show(this, "Cài đặt không thành công:\n" + ex.Message + "\n\nNếu ứng dụng đang mở, hãy đóng lại rồi thử lại; hoặc chọn thư mục khác.", Text, MessageBoxButtons.OK, MessageBoxIcon.Error);
                        foreach (Control c in Controls) c.Enabled = true; bar.Value = 0;
                    });
                }
            });
            t.IsBackground = true; t.Start();
        }

        void Say(string s, int pct)
        {
            BeginInvoke((MethodInvoker)delegate { status.Text = s; if (pct >= 0) bar.Value = Math.Min(100, pct); });
        }

        internal static void Extract(string dir, Action<string, int> Say)
        {
            Directory.CreateDirectory(dir);
            string root = Path.GetFullPath(dir).TrimEnd('\\') + "\\";
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream("payload.zip"))
            using (var zip = new ZipArchive(s, ZipArchiveMode.Read))
            {
                int n = zip.Entries.Count, i = 0;
                foreach (ZipArchiveEntry e in zip.Entries)
                {
                    i++;
                    string target = Path.GetFullPath(Path.Combine(dir, e.FullName.Replace('/', '\\')));
                    if (!target.StartsWith(root, StringComparison.OrdinalIgnoreCase)) continue; // chặn đường dẫn ra ngoài thư mục cài
                    if (e.FullName.EndsWith("/")) { Directory.CreateDirectory(target); continue; }
                    Directory.CreateDirectory(Path.GetDirectoryName(target));
                    e.ExtractToFile(target, true);
                    if (i % 5 == 0 || i == n) Say("Đang chép tệp " + i + "/" + n + ": " + e.Name, i * 90 / n);
                }
            }
        }

        internal static void MakeShortcut(string lnk, string exe)
        {
            Type t = Type.GetTypeFromProgID("WScript.Shell");
            object shell = Activator.CreateInstance(t);
            object sc = t.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { lnk });
            Type st = sc.GetType();
            st.InvokeMember("TargetPath", BindingFlags.SetProperty, null, sc, new object[] { exe });
            st.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, sc, new object[] { Path.GetDirectoryName(exe) });
            st.InvokeMember("Description", BindingFlags.SetProperty, null, sc, new object[] { "Ôn tập Kế toán tài chính" });
            string edge = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe");
            if (File.Exists(edge)) st.InvokeMember("IconLocation", BindingFlags.SetProperty, null, sc, new object[] { edge + ",0" });
            st.InvokeMember("Save", BindingFlags.InvokeMethod, null, sc, null);
        }

        internal static void WriteUninstaller(string dir, string desktopLnk, string startLnk, string version)
        {
            // Gỡ cài đặt: xóa shortcut, mục trong "Apps" và thư mục cài; giữ lại dữ liệu học tập (%LOCALAPPDATA%\KeToanTaiChinhApp)
            string cmd = Path.Combine(dir, "Go cai dat.cmd");
            var sb = new StringBuilder();
            sb.AppendLine("@echo off");
            sb.AppendLine("chcp 65001 >nul");
            sb.AppendLine("echo Go cai dat Ke toan tai chinh...");
            sb.AppendLine("taskkill /im KeToanTaiChinh.exe /f >nul 2>&1");
            if (desktopLnk != null) sb.AppendLine("del \"" + desktopLnk + "\" >nul 2>&1"); // chỉ xóa shortcut do trình cài đặt tạo
            if (startLnk != null) sb.AppendLine("del \"" + startLnk + "\" >nul 2>&1");
            sb.AppendLine("reg delete \"HKCU\\" + RegKey + "\" /f >nul 2>&1");
            sb.AppendLine("cd /d \"%TEMP%\" & echo Da go cai dat. & timeout /t 2 >nul & rmdir /s /q \"" + dir + "\"");
            File.WriteAllText(cmd, sb.ToString(), new UTF8Encoding(false));

            long size = 0; foreach (string f in Directory.GetFiles(dir, "*", SearchOption.AllDirectories)) size += new FileInfo(f).Length;
            using (RegistryKey k = Registry.CurrentUser.CreateSubKey(RegKey))
            {
                k.SetValue("DisplayName", AppName);
                k.SetValue("DisplayVersion", version);
                k.SetValue("Publisher", "@nhuyng2701");
                k.SetValue("InstallLocation", dir);
                k.SetValue("DisplayIcon", Path.Combine(dir, "KeToanTaiChinh.exe"));
                k.SetValue("UninstallString", "cmd.exe /c \"\"" + cmd + "\"\"");
                k.SetValue("URLInfoAbout", "https://github.com/nhuyng2701/on-tap-ke-toan-tai-chinh");
                k.SetValue("EstimatedSize", (int)(size / 1024), RegistryValueKind.DWord);
                k.SetValue("NoModify", 1, RegistryValueKind.DWord);
                k.SetValue("NoRepair", 1, RegistryValueKind.DWord);
            }
        }
    }
}
