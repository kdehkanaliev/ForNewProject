CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        total_price NUMERIC DEFAULT 0,
        status VARCHAR(20) DEFAULT 'pending'
          CHECK (status IN ('pending', 'shipped', 'delivered')),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
CREATE TABLE IF NOT EXISTS order_items (
        id SERIAL PRIMARY KEY,
        order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
        product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
        quantity INTEGER NOT NULL CHECK (quantity >= 1),
        unit_price NUMERIC NOT NULL
 );