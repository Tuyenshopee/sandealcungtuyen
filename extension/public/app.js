/*
=========================================

Hoàn Tiền Cùng Tuyền

app.js

Chức năng

✓ Khởi động hệ thống
✓ Gọi các module
✓ Không xử lý dữ liệu

=========================================
*/
// =========================
// Toast Notification
// =========================
function showToast(message, color = "#2ecc71") {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.style.background = color;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);

}

window.onload = function () {

    console.log("🚀 Khởi động Hoàn Tiền Cùng Tuyền...");

// Tải dữ liệu đã lưu
loadDatabase();

// Dashboard
renderDashboard();

// Danh sách khách chờ
renderWaitingList();

// Khung xử lý
renderProcessing();

// Lịch sử
renderHistory();

    console.log("✅ Hệ thống sẵn sàng.");

};