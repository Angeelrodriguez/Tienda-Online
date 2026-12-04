-- ============================================================
-- Tablas product, pedido y pedido_producto (la tabla user ya existe, la da el profesor)
-- Ejecutar con la base de datos ya seleccionada.
-- Los ids son BIGINT para coincidir con user.id.
--
-- Relaciones:
--   user 1 --- N product
--   user 1 --- N pedido
--   pedido N --- M product   (a traves de pedido_producto)
-- Un carrito es un pedido con estado 'CARRITO'.
-- ============================================================

-- Limpia intentos anteriores (user no se toca)
DROP TABLE IF EXISTS pedido_producto;
DROP TABLE IF EXISTS pedido;
DROP TABLE IF EXISTS product;

-- PRODUCT (1 user -> N products) ---------------------------------
CREATE TABLE product (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id          BIGINT        NOT NULL,
    nombre           VARCHAR(255)  NOT NULL,
    precio_unitario  DECIMAL(10,2) NOT NULL CHECK (precio_unitario >= 0),
    stock            INT           NOT NULL DEFAULT 0 CHECK (stock >= 0),
    imagen           VARCHAR(255)  NULL,   -- ruta o URL de la imagen (ej. 'img/portatil.jpg')
    CONSTRAINT fk_product_user
        FOREIGN KEY (user_id) REFERENCES user(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

-- PEDIDO (1 user -> N pedidos) -----------------------------------
-- Se llama "pedido" y no "order" porque ORDER es palabra reservada de SQL.
CREATE TABLE pedido (
    id_pedido      BIGINT AUTO_INCREMENT PRIMARY KEY,
    id_usuario     BIGINT        NOT NULL,
    fecha_pedido   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_entrega  DATE          NULL,
    -- CARRITO = en el carrito; el resto son pedidos ya realizados
    estado         ENUM('CARRITO','PENDIENTE','ENVIADO','ENTREGADO','CANCELADO')
                   NOT NULL DEFAULT 'CARRITO',
    precio_total   DECIMAL(10,2) NOT NULL DEFAULT 0 CHECK (precio_total >= 0),  -- suma de los precio_subtotal
    CONSTRAINT fk_pedido_user
        FOREIGN KEY (id_usuario) REFERENCES user(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

-- PEDIDO_PRODUCTO (N:M pedido <-> product) ------------------------
CREATE TABLE pedido_producto (
    id_pedido        BIGINT        NOT NULL,
    id_producto      BIGINT        NOT NULL,
    cantidad         INT           NOT NULL CHECK (cantidad > 0),
    precio_subtotal  DECIMAL(10,2) NOT NULL CHECK (precio_subtotal >= 0),  -- cantidad x precio_unitario
    PRIMARY KEY (id_pedido, id_producto),
    CONSTRAINT fk_pedido_producto_pedido
        FOREIGN KEY (id_pedido) REFERENCES pedido(id_pedido)
        ON UPDATE CASCADE
        ON DELETE CASCADE,          -- al borrar un pedido se borran sus lineas
    CONSTRAINT fk_pedido_producto_product
        FOREIGN KEY (id_producto) REFERENCES product(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;