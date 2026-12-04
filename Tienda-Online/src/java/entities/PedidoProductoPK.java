/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package entities;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.validation.constraints.NotNull;
import java.io.Serializable;

/**
 *
 * @author madrid
 */
@Embeddable
public class PedidoProductoPK implements Serializable {

    @Basic(optional = false)
    @NotNull
    @Column(name = "id_pedido")
    private long idPedido;
    @Basic(optional = false)
    @NotNull
    @Column(name = "id_producto")
    private long idProducto;

    public PedidoProductoPK() {
    }

    public PedidoProductoPK(long idPedido, long idProducto) {
        this.idPedido = idPedido;
        this.idProducto = idProducto;
    }

    public long getIdPedido() {
        return idPedido;
    }

    public void setIdPedido(long idPedido) {
        this.idPedido = idPedido;
    }

    public long getIdProducto() {
        return idProducto;
    }

    public void setIdProducto(long idProducto) {
        this.idProducto = idProducto;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (int) idPedido;
        hash += (int) idProducto;
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        // TODO: Warning - this method won't work in the case the id fields are not set
        if (!(object instanceof PedidoProductoPK)) {
            return false;
        }
        PedidoProductoPK other = (PedidoProductoPK) object;
        if (this.idPedido != other.idPedido) {
            return false;
        }
        if (this.idProducto != other.idProducto) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return "entities.PedidoProductoPK[ idPedido=" + idPedido + ", idProducto=" + idProducto + " ]";
    }
    
}
