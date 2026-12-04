-- 1. Christhan Jophet K. Gutang items table
CREATE TABLE public.items (
    id          UUID                PRIMARY KEY    DEFAULT     gen_random_uuid()
    
    ,name       VARCHAR(150)        NOT NULL
    
    ,price      NUMERIC(10, 2)      NOT NULL
        CHECK (price >=0)
    
    ,stock      INTEGER             NOT NULL       DEFAULT     0
        CHECK (stock >=0)
    
    ,created_at TIMESTAMPTZ         NOT NULL       DEFAULT     now()
    );

