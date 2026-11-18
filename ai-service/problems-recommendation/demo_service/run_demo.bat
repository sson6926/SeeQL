@echo off
chcp 65001 > nul
echo ===================================================
echo     SeeQL AI Recommendation Demo Server
echo ===================================================
echo Đang khởi động máy chủ FastAPI tại http://127.0.0.1:8000 ...
echo Hãy mở trình duyệt và truy cập: http://127.0.0.1:8000
echo Nhấn Ctrl + C để dừng máy chủ.
echo ===================================================
cd /d "%~dp0"
python -m uvicorn app:app --host 127.0.0.1 --port 8000 --reload
pause
