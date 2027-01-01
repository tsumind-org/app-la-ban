"""Cầu nối 127.0.0.1:<cổng> trong WSL tới 127.0.0.1:<cổng> của Windows, qua stdin/stdout của PowerShell. Không mở cổng ra ngoài máy."""
import socket, subprocess, sys, threading
P = int(sys.argv[1]); PS = "/mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe"
LENH = ("$c=New-Object Net.Sockets.TcpClient('127.0.0.1',%d);$s=$c.GetStream();$i=[Console]::OpenStandardInput();$o=[Console]::OpenStandardOutput();"
        "$a=$i.CopyToAsync($s);$b=$s.CopyToAsync($o,1);$null=[Threading.Tasks.Task]::WaitAny($a,$b);$c.Close()") % P
def phuc_vu(k):
    p = subprocess.Popen([PS, "-NoProfile", "-Command", LENH], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, bufsize=0)
    def len_():
        try:
            while (d := k.recv(65536)): p.stdin.write(d)
        except OSError: pass
        p.kill()
    threading.Thread(target=len_, daemon=True).start()
    try:
        while (d := p.stdout.read(65536)): k.sendall(d)
    except OSError: pass
    k.close(); p.kill()
s = socket.create_server(("127.0.0.1", P))
while True: threading.Thread(target=phuc_vu, args=(s.accept()[0],), daemon=True).start()
