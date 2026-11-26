-- ============================================================
-- Tablas product y pedido (la tabla user ya existe, la da el profesor)
-- Ejecutar con la base de datos ya seleccionada.
-- Los ids son BIGINT para coincidir con user.id.
-- ============================================================

-- Limpia intentos anteriores (solo estas dos tablas; user no se toca)
DROP TABLE IF EXISTS pedido;
DROP TABLE IF EXISTS product;

-- PRODUCT (1 user -> N products) ---------------------------------
CREATE TABLE product (
    id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id  BIGINT        NOT NULL,
    nombre   VARCHAR(255)  NOT NULL,
    precio   DECIMAL(10,2) NOT NULL CHECK (precio >= 0),
    stock    INT           NOT NULL DEFAULT 0 CHECK (stock >= 0),
    imagen   VARCHAR(255)  NULL,   -- ruta o URL de la imagen (ej. 'img/portatil.jpg')
    CONSTRAINT fk_product_user
        FOREIGN KEY (user_id) REFERENCES user(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

-- PEDIDO (1 user -> N pedidos, 1 product -> N pedidos) ------------
-- Se llama "pedido" y no "order" porque ORDER es palabra reservada de SQL.
CREATE TABLE pedido (
    id_pedido      BIGINT AUTO_INCREMENT PRIMARY KEY,
    id_usuario     BIGINT        NOT NULL,
    id_producto    BIGINT        NOT NULL,
    fecha_pedido   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_entrega  DATE          NULL,
    cantidad       INT           NOT NULL CHECK (cantidad > 0),
    precio         DECIMAL(10,2) NOT NULL CHECK (precio >= 0),  -- precio unitario al comprar
    CONSTRAINT fk_pedido_user
        FOREIGN KEY (id_usuario) REFERENCES user(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT fk_pedido_product
        FOREIGN KEY (id_producto) REFERENCES product(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;
