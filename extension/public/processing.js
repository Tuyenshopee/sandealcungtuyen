/*
=========================================
Hoàn Tiền Cùng Tuyền

processing.js
=========================================
*/

// =========================
// Hiển thị khung xử lý
// =========================
function renderProcessing() {

    const customerLink = document.getElementById("customerLink");
    const affiliateLink = document.getElementById("affiliateLink");

    if (database.processing === null) {

        customerLink.value = "";
        customerLink.placeholder = "Chọn khách ở trên...";
        affiliateLink.value = "";

        return;
    }

    // Hiển thị link Shopee của khách
    customerLink.value = database.processing.shopeeLink;
}

// =========================
// Gửi Affiliate
// =========================
function sendAffiliate() {

    if (database.processing === null) {
        alert("Hãy chọn khách.");
        return;
    }

    const affiliateLink = document
        .getElementById("affiliateLink")
        .value
        .trim();

    if (affiliateLink === "") {
       showToast("⚠ Nhập Link Affiliate", "#e67e22");
        return;
    }

    // Lưu lịch sử
    database.history.unshift({

        id: database.processing.id,

        customerName: database.processing.customerName,

        customerId: database.processing.customerId,

        shopeeLink: database.processing.shopeeLink,

        affiliateLink: affiliateLink,

        completedAt: new Date().toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit"
        })

    });

    // Xóa khỏi hàng đợi
    database.waiting = database.waiting.filter(
        customer => customer.id !== database.processing.id
    );

    // Nếu còn khách thì tự chọn khách tiếp theo
if (database.waiting.length > 0) {

    database.processing = {

        ...database.waiting[0],

        affiliateLink: "",

        processingAt: new Date().toLocaleTimeString()

    };

} else {

    database.processing = null;

}

// Xóa ô nhập Affiliate
document.getElementById("affiliateLink").value = "";

// Cập nhật giao diện
renderDashboard();
renderWaitingList();
renderProcessing();
renderHistory();

saveDatabase();

   showToast("✅ Đã gửi cho khách");

}
// =========================
// Copy Link Shopee
// =========================
function copyShopeeLink() {

    if (database.processing === null) {
        showToast("⚠ Hãy chọn khách", "#e67e22");
        return;
    }

    const customerLink =
        document.getElementById("customerLink");

    customerLink.select();
    customerLink.setSelectionRange(0, 99999);

    navigator.clipboard.writeText(customerLink.value);

    alert("📋 Đã copy Link Shopee.");
}