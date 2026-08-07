// ================================
// Hoàn Tiền Cùng Tuyền - Admin
// ================================

// Danh sách khách đang chờ (dữ liệu mẫu)
let waitingUsers = [
    {
        id: 1,
        name: "Nguyễn Văn A",
        link: "https://s.shopee.vn/abc123",
        time: "13:25"
    },
    {
        id: 2,
        name: "Lan",
        link: "https://s.shopee.vn/xyz789",
        time: "13:27"
    },
    {
        id: 3,
        name: "Minh",
        link: "https://s.shopee.vn/123456",
        time: "13:31"
    }
];

// Lịch sử xử lý
let historyList = [];

// Khách đang chọn
let currentUser = null;

// Element
const waitingList = document.getElementById("waitingList");
const customerLink = document.getElementById("customerLink");
const affiliateLink = document.getElementById("affiliateLink");
const history = document.getElementById("history");
const sendBtn = document.getElementById("sendBtn");

// ================================
// Hiển thị khách chờ
// ================================
function renderWaitingList() {

    waitingList.innerHTML = "";

    if (waitingUsers.length === 0) {

        waitingList.innerHTML = `
            <p>🎉 Không còn khách nào đang chờ.</p>
        `;
        return;
    }

    waitingUsers.forEach(user => {

        waitingList.innerHTML += `
            <div class="waiting-item">

                <h3>🟢 ${user.name}</h3>

                <p>⏰ ${user.time}</p>

                <p>📦 Có 1 link cần xử lý</p>

                <button onclick="selectUser(${user.id})">
                    Xử lý
                </button>

            </div>
        `;
    });

}

// ================================
// Chọn khách
// ================================
window.selectUser = function(id){

    currentUser = waitingUsers.find(u => u.id === id);

    customerLink.value = currentUser.link;

    affiliateLink.focus();

}

// ================================
// Gửi cho khách
// ================================
sendBtn.addEventListener("click", ()=>{

    if(currentUser == null){

        alert("Hãy chọn khách trước.");

        return;

    }

    if(affiliateLink.value.trim() == ""){

        alert("Chưa dán link Affiliate.");

        return;

    }

    historyList.unshift({

        name: currentUser.name,

        customerLink: currentUser.link,

        affiliateLink: affiliateLink.value,

        time: new Date().toLocaleString()

    });

    waitingUsers = waitingUsers.filter(u => u.id !== currentUser.id);

    renderHistory();

    renderWaitingList();

    customerLink.value = "";

    affiliateLink.value = "";

    currentUser = null;

    alert("Đã xử lý xong!");

});

// ================================
// Lịch sử
// ================================
function renderHistory(){

    history.innerHTML = "";

    if(historyList.length == 0){

        history.innerHTML = "Chưa có dữ liệu.";

        return;

    }
    historyList.forEach(item=>{

        history.innerHTML += `

        <div class="history-item">

            <b>✅ ${item.name}</b><br><br>

            🕒 ${item.time}<br><br>

            📦 Link khách:<br>
            ${item.customerLink}<br><br>

            🎁 Link Affiliate:<br>
            ${item.affiliateLink}

        </div>

        `;

    });

}

// Khởi động
renderWaitingList();

renderHistory();