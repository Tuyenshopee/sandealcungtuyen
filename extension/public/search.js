/*
=========================================
Hoàn Tiền Cùng Tuyền

search.js
=========================================
*/

function searchCustomer() {

    const keyword = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    renderWaitingList(keyword);

}
function clearSearch() {

    document.getElementById("searchInput").value = "";

    renderWaitingList();

}