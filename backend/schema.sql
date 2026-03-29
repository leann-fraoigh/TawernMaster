CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY,
    username TEXT UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL UNIQUE,
    salt TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL DEFAULT current_timestamp
);

CREATE TABLE IF NOT EXISTS recipes (
    id INT PRIMARY KEY,
    user_id INT NOT NULL,
    name TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT current_timestamp,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS ingredients (
    id INT PRIMARY KEY,
    recipe_id INT NOT NULL,
    name TEXT NOT NULL,
    amount REAL NOT NULL,
    amount_max REAL,
    amount_unit TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT current_timestamp,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id)
);

CREATE TABLE IF NOT EXISTS oven_settings (
    id INT PRIMARY KEY,
    recipe_id INT NOT NULL,
    temperature INT NOT NULL,
    time REAL,
    time_max REAL,
    time_unit TEXT,
    created_at TEXT NOT NULL DEFAULT current_timestamp,
    FOREIGN KEY (recipe_id) REFERENCES recipes(id)
);

