CREATE TABLE IF NOT EXISTS store_products (
 id text PRIMARY KEY, size text NOT NULL, price_paise integer NOT NULL CHECK(price_paise>0),
 stock integer NOT NULL DEFAULT 0 CHECK(stock>=0), active boolean NOT NULL DEFAULT true
);
INSERT INTO store_products(id,size,price_paise) VALUES
 ('ghee-250','250 ml',59900),('ghee-500','500 ml',109900),('ghee-1000','1 litre',179900)
 ON CONFLICT(id) DO NOTHING;
CREATE TABLE IF NOT EXISTS store_carts (
 user_id text PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
 items jsonb NOT NULL DEFAULT '[]', updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS store_orders (
 id uuid PRIMARY KEY, user_id text NOT NULL REFERENCES "user"(id),
 request_key text NOT NULL, fingerprint text NOT NULL, items jsonb NOT NULL, address jsonb NOT NULL,
 subtotal_paise integer NOT NULL, delivery_paise integer NOT NULL DEFAULT 9900,
 total_paise integer NOT NULL, payment_method text NOT NULL CHECK(payment_method IN ('cod','prepaid')),
 status text NOT NULL DEFAULT 'pending', payment_status text NOT NULL DEFAULT 'unpaid',
 tracking text, created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(user_id,request_key)
);
CREATE INDEX IF NOT EXISTS store_orders_user_created ON store_orders(user_id,created_at DESC);
CREATE TABLE IF NOT EXISTS store_payment_attempts (
 id uuid PRIMARY KEY, order_id uuid NOT NULL REFERENCES store_orders(id),
 gateway_payment_id text UNIQUE, gateway_order_id text, checkout_url text,
 status text NOT NULL DEFAULT 'creating', created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS store_one_active_attempt ON store_payment_attempts(order_id) WHERE status IN ('creating','pending');
CREATE TABLE IF NOT EXISTS store_payment_events (
 event_key text PRIMARY KEY, payment_id text NOT NULL, outcome text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS store_admins (user_id text PRIMARY KEY REFERENCES "user"(id));
CREATE TABLE IF NOT EXISTS store_audit (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, user_id text NOT NULL, action text NOT NULL,
 target text NOT NULL, details jsonb NOT NULL DEFAULT '{}', created_at timestamptz NOT NULL DEFAULT now()
);
