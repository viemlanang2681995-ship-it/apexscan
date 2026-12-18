# ApexScan Terminal — Pre-Trade Market Scanner & Auto S/R Analyzer

Ứng dụng Desktop (Tauri v2 + React + TypeScript + Tailwind CSS) chuyên dùng để **theo dõi biểu đồ thực tế, quét tín hiệu và kiểm tra trạng thái thị trường trước khi vào lệnh** cho Crypto, Forex/Vàng và Chứng khoán Mỹ.

> **Read-Only Market Data:** Ứng dụng chỉ đọc dữ liệu thị trường để phân tích — **KHÔNG** tích hợp đặt lệnh hay lưu API key giao dịch.

---

## Tính năng chính

- **Top Bar:** Chọn tài sản, chuyển khung thời gian (`1m`, `5m`, `15m`, `1H`, `4H`, `1D`, `1W`), chuyển chế độ **1 Biểu đồ lớn / Lưới 2x2 đa khung (`1W`, `1D`, `4H`, `15m`)**, bật/tắt nhanh **Auto S/R**, **Volume**, **EMA (20/50/200)**, **Bollinger Bands**, khung phụ **RSI / MACD / ATR**, đèn báo kết nối WebSocket real-time.
- **Left Sidebar:** Watchlist 3 nhóm (**Crypto**: `BTCUSDT`, `ETHUSDT`, `SOLUSDT`; **Forex & Vàng**: `XAU_USD`, `EUR_USD`, `GBP_USD`; **US Stocks**: `AAPL`, `NVDA`, `SPY`), lọc trạng thái (`Uptrend`, `Gần Hỗ trợ D1`, `Chạm Kháng cự W1`, `Vol Spike`) và bảng các vùng S/R D1/W1 đang hoạt động.
- **Center Chart (`lightweight-charts`):**
  - Biểu đồ nến Nhật + **Volume Histogram** + đường **Volume MA 20** nhận diện nến bùng nổ thanh khoản.
  - **Auto D1 & W1 S/R:** Tự động chạy ngầm tải nến `1D` & `1W` dù đang xem ở khung nhỏ, tìm Pivot High/Low, gom cụm vùng giá theo ATR/% và đếm số lần giá test. Vẽ **W1** nét liền nổi bật, **D1** nét đứt kèm nhãn (`W1 Res (3x)`, `D1 Sup (2x)`).
  - Tự động gắn mũi tên tín hiệu (`setMarkers`) khi Volume Spike xuất hiện tại vùng S/R hoặc đảo chiều/phá vỡ.
  - Vẽ đường tham chiếu **Entry**, **SL**, **TP** đồng bộ với Position Size Planner.
- **Right Panel:**
  - **Pre-Trade Checklist:** Đánh giá xu hướng D1/H4 (`EMA 50 & 200`), khoảng cách `%` và `ATR` tới S/R D1/W1, xác nhận dòng tiền Volume MA 20, động lượng RSI và kết luận **READY / CAUTION / WAIT**.
  - **Position Size Planner:** Nhập Vốn, % Rủi ro (mặc định 1%), Entry, SL, TP -> tính khối lượng (`Units` / `Lots`) và tỷ lệ `R:R`, kèm lưu **Nhật ký Setup**.
  - **Thông báo Desktop + Âm thanh:** Tự động cảnh báo qua `@tauri-apps/plugin-notification` khi giá vào vùng S/R D1/W1 kèm Volume Spike hoặc chạm mức giá cảnh báo thủ công.

---

## Chạy ngay không cần cài thêm phần mềm

Mở thư mục `d:\TRading` và **nhấp đúp trực tiếp vào file `ApexScan.exe`**.

- `ApexScan.exe` tích hợp sẵn HTTP server cục bộ (`127.0.0.1:41739`) phục vụ bản build hoàn chỉnh trong `dist/` và tự mở cửa sổ ứng dụng Desktop riêng biệt (App Mode) trên Windows mà **không cần** cài Node.js, Rust hay Visual Studio Build Tools.
- Dữ liệu Crypto (`BTCUSDT`, `ETHUSDT`, `SOLUSDT`) kết nối **Binance Public WebSocket & REST** chạy live ngay lập tức.
- Forex/Vàng (`XAU_USD`, `EUR_USD`, `GBP_USD`) và Chứng khoán Mỹ (`AAPL`, `NVDA`, `SPY`) mặc định dùng dữ liệu mô phỏng chuẩn để phân tích thử ngay.

---

## Tuỳ chọn dành cho lập trình viên (Tauri v2 Dev / Build)

1. **Node.js (LTS v20+)** & `npm`
2. **Rust & Cargo** (`rustup-init.exe`)
3. **Microsoft C++ Build Tools** (Desktop development with C++) & **Microsoft Edge WebView2 Runtime** (có sẵn trên Windows 11, hoặc tải Evergreen WebView2 nếu dùng Windows 10)

---

## Cài đặt & Chạy ứng dụng

1. Tạo file `.env` từ mẫu (không bắt buộc — Binance Crypto chạy live ngay không cần key; OANDA/Alpaca tự động fallback sang dữ liệu mô phỏng chuẩn nếu chưa điền key):

```powershell
Copy-Item .env.example .env
```

2. Cài đặt dependencies:

```powershell
npm install
```

3. Chạy ứng dụng Desktop Tauri v2 (dev mode):

```powershell
npm run tauri dev
```

*(Hoặc chỉ xem giao diện web qua Vite: `npm run dev` — Build bản cài đặt Windows `.msi`/`.exe`: `npm run tauri build`)*.
