CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  zalo_id TEXT UNIQUE,
  name TEXT,
  phone TEXT,
  bank_name TEXT,
  bank_number TEXT,
  wallet_pending INTEGER DEFAULT 0,
  wallet_available INTEGER DEFAULT 0,
  wallet_paid INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE links (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  original_link TEXT,
  affiliate_link TEXT,
  status TEXT DEFAULT 'waiting',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  order_code TEXT,
  product_name TEXT,
  order_amount INTEGER,
  commission INTEGER,
  cashback INTEGER,
  status TEXT DEFAULT 'pending',
  order_date DATETIME,
  completed_date DATETIME
);

CREATE TABLE withdrawals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  amount INTEGER,
  bank_name TEXT,
  bank_number TEXT,
  status TEXT DEFAULT 'waiting',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);