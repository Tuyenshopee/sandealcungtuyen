/*
=========================================
Hoàn Tiền Cùng Tuyền

history.js

Chức năng
✓ Hiển thị lịch sử
✓ Xem chi tiết

=========================================
*/

const historyContainer = document.getElementById("history");

// =====================================
// Hiển thị lịch sử
// =====================================
function renderHistory() {

    historyContainer.innerHTML = "";

    if (database.history.length === 0) {

        historyContainer.innerHTML = `
            <div class="history-item">
                📭 Chưa có lịch sử xử lý.
            </div>
        `;

        return;
    }

    database.history.forEach((item, index) => {

        historyContainer.innerHTML += `

            <div class="history-item">

                <h3>✅ ${item.customerName}</h3>

                <p>🕒 ${item.completedAt}</p>

                <button onclick="viewHistory(${index})">
                    📋 Xem chi tiết
                </button>

            </div>

        `;

    });

}

// =====================================
// Xem chi tiết
// =====================================
function viewHistory(index) {

    const item = database.history[index];

    alert(

`👤 Khách hàng: ${item.customerName}

🆔 Mã khách: ${item.customerId}

━━━━━━━━━━━━━━━━━━

📦 Link Shopee

${item.shopeeLink}

━━━━━━━━━━━━━━━━━━

🎁 Link Affiliate

${item.affiliateLink}

━━━━━━━━━━━━━━━━━━

🕒 Hoàn thành

${item.completedAt}`

    );

}