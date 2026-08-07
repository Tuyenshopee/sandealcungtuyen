/*
=========================================
Hoàn Tiền Cùng Tuyền

waiting.js

Chức năng
✓ Hiển thị hàng đợi
✓ Chọn khách để xử lý

=========================================
*/

const waitingList = document.getElementById("waitingList");

// =========================
// Hiển thị hàng đợi
// =========================
function renderWaitingList(keyword = "") {

    waitingList.innerHTML = "";

    if (database.waiting.length === 0) {

        waitingList.innerHTML = `
            <div class="waiting-item">
                🎉 Không còn khách nào đang chờ xử lý.
            </div>
        `;

        return;
    }

    database.waiting
.filter(customer => {

    if (keyword === "") return true;

    return (

        customer.customerName
            .toLowerCase()
            .includes(keyword)

        ||

        customer.customerId
            .toLowerCase()
            .includes(keyword)

    );

})
.forEach((customer, index) => {

        let buttonText = "";
        let buttonClass = "";

        if (
            database.processing &&
            database.processing.id === customer.id
        ) {

            buttonText = "🟡 Đang xử lý";
            buttonClass = "processing";

        } else {

            buttonText = "⏳ Đợi lượt";
            buttonClass = "waiting";

        }

        waitingList.innerHTML += `

            <div class="waiting-item waiting-card">

                <h3>${index + 1}. ${customer.customerName}</h3>

                <p>🆔 ${customer.customerId}</p>

                <p>⏰ ${customer.createdAt}</p>

                <button
                    class="${buttonClass}"
                    onclick="selectCustomer(${customer.id})"
                >
                    ${buttonText}
                </button>

            </div>

        `;

    });

}

// =========================
// Chọn khách
// =========================
function selectCustomer(id) {

    console.log("Đã bấm nút Xử lý:", id);

    const customer = database.waiting.find(
        item => item.id === id
    );

    if (!customer) return;

    database.processing = {

        ...customer,

        affiliateLink: "",

        processingAt: new Date().toLocaleTimeString()

    };
    saveDatabase();

    console.log(database.processing);

    renderWaitingList();
    renderProcessing();

}