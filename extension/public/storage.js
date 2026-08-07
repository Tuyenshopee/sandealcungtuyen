/*
=========================================
Hoàn Tiền Cùng Tuyền

storage.js
=========================================
*/

// Lưu dữ liệu
function saveDatabase() {

    localStorage.setItem(
        "hoantien-db",
        JSON.stringify(database)
    );

}

// Tải dữ liệu
function loadDatabase() {

    const data = localStorage.getItem("hoantien-db");

    if (!data) return;

    Object.assign(
        database,
        JSON.parse(data)
    );

}