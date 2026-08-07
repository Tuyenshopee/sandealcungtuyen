/*
=========================================
Hoàn Tiền Cùng Tuyền

dashboard.js

Chức năng
✓ Hiển thị Dashboard
✓ Cập nhật số liệu

=========================================
*/

// =====================================
// Hiển thị Dashboard
// =====================================
function renderDashboard() {

    // Link hôm nay
    database.dashboard.totalToday =
    database.waiting.length;
    // Đang chờ
    database.dashboard.waiting =
        database.waiting.length;

    // Đã xử lý
    database.dashboard.completed =
        database.history.length;

    // Hiển thị lên giao diện
    document.getElementById("totalLinks").textContent =
        database.dashboard.totalToday;

    document.getElementById("waitingCount").textContent =
        database.dashboard.waiting;

    document.getElementById("completedCount").textContent =
        database.dashboard.completed;

}