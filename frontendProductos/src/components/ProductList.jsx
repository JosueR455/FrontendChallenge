import React from 'react';

const ProductList = ({ products, loading, error, onRetry }) => {

  //función para formatear las fecha
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div>Cargando productos...</div>;
  }

  if (error) {
    return (
      <div>
        <p style={{ color: 'red' }}>{error}</p>
        <p>Favor asegurarse que el backend esté activo https://localhost:7035</p>
        <button onClick={onRetry}>Reintentar</button>
      </div>
    );
  }

  return (
    <div>
      // Encabezado con el total de productos
      <h2>Lista de Productos</h2>
      <p>Total: {products.length} productos</p>
      
      {/*tabla de productos */}
      <table style={{ 
        width: '100%', 
        borderCollapse: 'collapse', 
        marginTop: '20px',
        border: '1px solid #ccc'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#f5f5f5' }}>
            <th style={{ 
              border: '1px solid #ccc', 
              padding: '12px', 
              textAlign: 'left',
              fontWeight: 'bold'
            }}>ID:</th>
            <th style={{ 
              border: '1px solid #ccc', 
              padding: '12px', 
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Nombre:</th>
            <th style={{ 
              border: '1px solid #ccc', 
              padding: '12px', 
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Precio:</th>
            <th style={{ 
              border: '1px solid #ccc', 
              padding: '12px', 
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Fecha de vencimiento:</th>
            <th style={{ 
              border: '1px solid #ccc', 
              padding: '12px', 
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Comentario:</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.idProducto} style={{ 
              borderBottom: '1px solid #ccc'
            }}>
              <td style={{ 
                border: '1px solid #ccc', 
                padding: '12px' 
              }}>{product.idProducto}</td>
              <td style={{ 
                border: '1px solid #ccc', 
                padding: '12px' 
              }}>{product.nombreProducto}</td>
              <td style={{ 
                border: '1px solid #ccc', 
                padding: '12px' 
              }}>${product.precioProducto.toFixed(2)}</td>
              <td style={{ 
                border: '1px solid #ccc', 
                padding: '12px' 
              }}>{formatDate(product.fechaVencimiento)}</td>
              <td style={{ 
                border: '1px solid #ccc', 
                padding: '12px' 
              }}>{product.comentario || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mensaje si no hay productos */}
      {products.length === 0 && (
        <p>No hay productos disponibles.</p>
      )}
    </div>
  );
};

export default ProductList;