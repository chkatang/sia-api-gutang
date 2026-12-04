-- 3. Christhan Jophet K. Gutang create order items table
CREATE TABLE public.order_items (
    id              UUID                PRIMARY KEY    DEFAULT     gen_random_uuid()

    ,order_id       UUID                NOT NULL
        REFERENCES 
        public.orders(id) 
        ON DELETE CASCADE

    ,item_id        UUID                NOT NULL
        REFERENCES 
        public.items(id) 
        ON DELETE RESTRICT

    ,quantity       INTEGER             NOT NULL
        CHECK (quantity > 0)

    ,unit_price     NUMERIC(10, 2)      NOT NULL
        CHECK (unit_price >=0)

    );
