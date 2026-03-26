CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        title VARCHAR(150) NOT NULL CHECK (char_length(title) >= 2),
        description TEXT,
        price NUMERIC NOT NULL CHECK (price > 0),
        category VARCHAR(100) NOT NULL,
        stock INTEGER NOT NULL CHECK (stock >= 0),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );