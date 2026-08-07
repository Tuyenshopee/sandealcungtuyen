/*
=========================================
Hoàn Tiền Cùng Tuyền

Database V1
=========================================
*/

const database = {

    dashboard: {

        totalToday: 0,

        waiting: 0,

        completed: 0

    },

    waiting: [

        {
            id: 1,
            customerName: "Nguyễn Văn A",
            customerId: "KH001",
            shopeeLink: "https://s.shopee.vn/abc123",
            createdAt: "13:25",
            status: "waiting"
        },

        {
            id: 2,
            customerName: "Lan",
            customerId: "KH002",
            shopeeLink: "https://s.shopee.vn/xyz789",
            createdAt: "13:27",
            status: "waiting"
        },

        {
            id: 3,
            customerName: "Minh",
            customerId: "KH003",
            shopeeLink: "https://s.shopee.vn/123456",
            createdAt: "13:31",
            status: "waiting"
        }

    ],

    processing: null,

    history: [],

    customers: []

};

// Khởi tạo Dashboard
database.dashboard.totalToday = database.waiting.length;
database.dashboard.waiting = database.waiting.length;
database.dashboard.completed = 0;