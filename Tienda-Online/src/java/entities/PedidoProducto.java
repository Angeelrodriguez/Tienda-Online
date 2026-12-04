/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package entities;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.NamedQueries;
import jakarta.persistence.NamedQuery;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import jakarta.xml.bind.annotation.XmlRootElement;
import java.io.Serializable;
import java.math.BigDecimal;

/**
 *
 * @author madrid
 */
@Entity
@Table(name = "pedido_producto")
@XmlRootElement
@NamedQueries({
    @NamedQuery(name = "PedidoProducto.findAll", query = "SELECT p FROM PedidoProducto p"),
    @NamedQuery(name = "PedidoProducto.findByIdPedido", query = "SELECT p FROM PedidoProducto p WHERE p.pedidoProductoPK.idPedido = :idPedido"),
    @NamedQuery(name = "PedidoProducto.findByIdProducto", query = "SELECT p FROM PedidoProducto p WHERE p.pedidoProductoPK.idProducto = :idProducto"),
    @NamedQuery(name = "PedidoProducto.findByCantidad", query = "SELECT p FROM PedidoProducto p WHERE p.cantidad = :cantidad"),
    @NamedQuery(name = "PedidoProducto.findByPrecioSubtotal", query = "SELECT p FROM PedidoProducto p WHERE p.precioSubtotal = :precioSubtotal")})
public class PedidoProducto implements Serializable {

    private static final long serialVersionUID = 1L;
    @EmbeddedId
    protected PedidoProductoPK pedidoProductoPK;
    @Basic(optional = false)
    @NotNull
    @Column(name = "cantidad")
    private int cantidad;
    // @Max(value=?)  @Min(value=?)//if you know range of your decimal fields consider using these annotations to enforce field validation
    @Basic(optional = false)
    @NotNull
    @Column(name = "precio_subtotal")
    private BigDecimal precioSubtotal;
    @JoinColumn(name = "id_pedido", referencedColumnName = "id_pedido", insertable = false, updatable = false)
    @ManyToOne(optional = false)
    private Pedido pedido;
    @JoinColumn(name = "id_producto", referencedColumnName = "id", insertable = false, updatable = false)
    @ManyToOne(optional = false)
    private Product product;

    public PedidoProducto() {
    }

    public PedidoProducto(PedidoProductoPK pedidoProductoPK) {
        this.pedidoProductoPK = pedidoProductoPK;
    }

    public PedidoProducto(PedidoProductoPK pedidoProductoPK, int cantidad, BigDecimal precioSubtotal) {
        this.pedidoProductoPK = pedidoProductoPK;
        this.cantidad = cantidad;
        this.precioSubtotal = precioSubtotal;
    }

    public PedidoProducto(long idPedido, long idProducto) {
        this.pedidoProductoPK = new PedidoProductoPK(idPedido, idProducto);
    }

    public PedidoProductoPK getPedidoProductoPK() {
        return pedidoProductoPK;
    }

    public void setPedidoProductoPK(PedidoProductoPK pedidoProductoPK) {
        this.pedidoProductoPK = pedidoProductoPK;
    }

    public int getCantidad() {
        return cantidad;
    }

    public void setCantidad(int cantidad) {
        this.cantidad = cantidad;
    }

    public BigDecimal getPrecioSubtotal() {
        return precioSubtotal;
    }

    public void setPrecioSubtotal(BigDecimal precioSubtotal) {
        this.precioSubtotal = precioSubtotal;
    }

    public Pedido getPedido() {
        return pedido;
    }

    public void setPedido(Pedido pedido) {
        this.pedido = pedido;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (pedidoProductoPK != null ? pedidoProductoPK.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        // TODO: Warning - this method won't work in the case the id fields are not set
        if (!(object instanceof PedidoProducto)) {
            return false;
        }
        PedidoProducto other = (PedidoProducto) object;
        if ((this.pedidoProductoPK == null && other.pedidoProductoPK != null) || (this.pedidoProductoPK != null && !this.pedidoProductoPK.equals(other.pedidoProductoPK))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return "entities.PedidoProducto[ pedidoProductoPK=" + pedidoProductoPK + " ]";
    }
    
}
