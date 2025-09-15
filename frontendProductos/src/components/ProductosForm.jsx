import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";

function ProductosForm({ handleClose, addProduct, editingProduct, updateProduct }) {
    const [nombreProducto, setNombreProducto] = useState("");
    const [precioProducto, setPrecioProducto] = useState("");
    const [fechaVencimiento, setFechaVencimiento] = useState("");
    const [comentario, setComentario] = useState("");

    useEffect(() => {
        if (editingProduct) {
            setNombreProducto(editingProduct.nombreProducto);
            setPrecioProducto(editingProduct.precioProducto.toString());
            
            //formatear fecha para el input tipo date (YYYY-MM-DD)
            let dateString = editingProduct.fechaVencimiento;
            if (dateString) {
                const date = new Date(dateString);
                // Verificar que la fecha es válida
                if (!isNaN(date.getTime())) {
                    setFechaVencimiento(date.toISOString().split('T')[0]);
                } else {
                    setFechaVencimiento("");
                }
            } else {
                setFechaVencimiento("");
            }
            
            setComentario(editingProduct.comentario || "");
        } else {
            //Limpiar formulario para nuevo producto, no es necesario pero para mantener el control al terminar de actualizar
            setNombreProducto("");
            setPrecioProducto("");
            setFechaVencimiento("");
            setComentario("");
        }
    }, [editingProduct]); //indica que use effect se ejecute solo cuando editingProduct cambie

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validación - comentario puede ir vacío
        if (!nombreProducto.trim() || !precioProducto.trim() || !fechaVencimiento) {
            alert('Por favor completa todos los campos obligatorios');
            return;
        }

        // Convertir precio a número
        const precio = parseFloat(precioProducto);
        if (isNaN(precio) || precio <= 0) {
            alert('Por favor ingresa un precio válido mayor a 0');
            return;
        }

        //Formatear fecha para envío a la API (ISO string)
        const fechaISO = new Date(fechaVencimiento).toISOString();

        const productData = {
            NombreProducto: nombreProducto,
            PrecioProducto: precio,
            FechaVencimiento: fechaISO,
            comentario: comentario.trim() || null
        };

        if (editingProduct) {
            // Agregar el ID para la actualización
            const updatedData = {
                ...editingProduct,
                ...productData
            };
            updateProduct(updatedData);
        } else {
            addProduct(productData);
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            
            {/* Título del formulario */}
            <Typography variant="h6" sx={{ mb: 1, textAlign: 'center' }}>
                {editingProduct ? `Editar Producto (ID: ${editingProduct.idProducto})` : 'Agregar Nuevo Producto'}
            </Typography>
            
            <TextField
                label="Nombre del Producto"
                value={nombreProducto}
                onChange={(e) => setNombreProducto(e.target.value)}
                required
                fullWidth
            />

            <TextField
                label="Precio del Producto"
                type="number"
                inputProps={{ step: "0.01", min: "0.01" }}
                value={precioProducto}
                onChange={(e) => setPrecioProducto(e.target.value)}
                required
                fullWidth
            />

            <TextField
                type="date"
                InputLabelProps={{ shrink: true }}
                label="Fecha de Vencimiento"
                value={fechaVencimiento}
                onChange={(e) => setFechaVencimiento(e.target.value)}
                required
                fullWidth
            />

            <TextField
                label="Comentario"
                multiline
                rows={3}
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                placeholder="Comentario opcional..."
                fullWidth
            />

            <Stack direction="row" justifyContent="space-between" sx={{ mt: 2 }}>
                <Button type="submit" variant="contained" color="primary">
                    {editingProduct ? "Actualizar Producto" : "Agregar Producto"}
                </Button>
                <Button variant="outlined" color="secondary" onClick={handleClose}>
                    Cancelar
                </Button>
            </Stack>

        </Box>
    );
}

export default ProductosForm;