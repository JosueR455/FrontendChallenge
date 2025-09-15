import { Stack, Typography } from "@mui/material";

function ViewProductoModal({ producto }) {
  
  if (!producto) return null;

  //función para formatear fecha
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Detalles del Producto</Typography>
      <Typography><strong>ID:</strong> {producto.idProducto}</Typography>
      <Typography><strong>Nombre:</strong> {producto.nombreProducto}</Typography>
      <Typography><strong>Precio:</strong> ${producto.precioProducto.toFixed(2)}</Typography>
      <Typography><strong>Fecha de Vencimiento:</strong> {formatDate(producto.fechaVencimiento)}</Typography>
      <Typography><strong>Comentario:</strong> {producto.comentario || 'Sin comentario'}</Typography>
    </Stack>
  );
}

export default ViewProductoModal;