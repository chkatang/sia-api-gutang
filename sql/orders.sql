-- 2. Christhan Jophet K. Gutang orders table
CREATE TABLE public.orders (
    id              UUID                PRIMARY KEY    DEFAULT     gen_random_uuid()

    ,user_id        UUID                NOT NULL
        REFERENCES 
        auth.users(id) 
        ON DELETE RESTRICT
    
    ,total_amount NUMERIC(10, 2)        NOT NULL
        CHECK (total_amount >=0)

    ,status      VARCHAR(50)            NOT NULL       DEFAULT     'pending'
        CHECK (status IN (
            'pending'
            ,'processing'
            ,'completed'
            ,'cancelled'))

    ,created_at TIMESTAMPTZ             NOT NULL       DEFAULT     now()
    );
