CREATE TABLE patients (

    patient_id SERIAL PRIMARY KEY,

    full_name VARCHAR(100),

    email VARCHAR(100) UNIQUE,

    password_hash TEXT,

    age INT,

    gender VARCHAR(20),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
