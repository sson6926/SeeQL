@echo off
chcp 65001 > nul
echo ===================================================
echo     SeeQL AI Recommendation Demo Server
echo ===================================================
cd /d "%~dp0"

python -c "import fastapi, uvicorn, joblib, sklearn" 2>nul
if %errorlevel% neq 0 (
    echo [THÔNG BÁO] Đang kiểm tra và cài đặt các thư viện cần thiết (chỉ cần làm 1 lần)...
    pip install -r requirements.txt
    if %errorlevel% neq 0 (
        echo [LỖI] Cài đặt thư viện thất bại. Hãy kiểm tra kết nối mạng hoặc quyền admin rồi thử lại.
        pause
        exit /b 1
    )
)

echo Đang khởi động máy chủ FastAPI tại http://127.0.0.1:8000 ...
echo Hãy mở trình duyệt và truy cập: http://127.0.0.1:8000
echo ===================================================
echo [HƯỚNG DẪN ĐÓNG SERVER]
echo   - Cách 1: Bấm tổ hợp phím Ctrl + C trong cửa sổ này (chọn Y nếu hỏi).
echo   - Cách 2: Bấm nút [X] ở góc trên bên phải để tắt cửa sổ này.
echo ===================================================
python -m uvicorn app:app --host 127.0.0.1 --port 8000 --reload
pause
