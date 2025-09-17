import React, { useState, useEffect } from 'react';
import { Container, Button, Modal, Box, TextField, Stack, Typography } from '@mui/material';
import axios from 'axios';
import ProductList from './components/ProductList';
import ViewProductoModal from './components/ViewProductoModal';
import ProductosForm from './components/ProductosForm';
import './App.css';

function App() {
  //Estados para productos
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //Estados para modales recordando que material ui maneja los modales con booleanos
  const [openView, setOpenView] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [viewingProduct, setViewingProduct] = useState(null); // producto a ver
  const [editingProduct, setEditingProduct] = useState(null); // producto a editar

  //Estados para la búsqueda por ID
  const [searchId, setSearchId] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [foundProduct, setFoundProduct] = useState(null);

  //Función para obtener todos los productos de la lista inicial
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('https://localhost:7035/api/Productos');
      setProducts(response.data);
    } catch (err) {
      setError('Error al cargar los productos: ' + err.message);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  //Función para buscar producto por ID
  const searchProductById = async () => {
    if (!searchId.trim()) {
      setSearchError('Por favor ingresa un ID válido');
      return;
    }

    try {
      setSearchLoading(true);
      setSearchError(null);
      
      const response = await axios.get(`https://localhost:7035/api/Productos/${searchId}`);
      setFoundProduct(response.data); // Guardar el producto encontrado
      setViewingProduct(response.data);
      setOpenView(true);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setSearchError(`No se encontró un producto con el ID ${searchId}`);
      } else {
        setSearchError('Error al buscar el producto: ' + err.message);
      }
      setFoundProduct(null); // Limpiar producto encontrado en caso de error
      console.error('Error:', err);
    } finally {
      setSearchLoading(false);
    }
  };

  //Función para crear producto
  const addProduct = async (productData) => {
    try {
      const response = await axios.post('https://localhost:7035/api/Productos', productData);
      console.log('Producto creado:', response.data);
      
      // Recargar la lista de productos
      await fetchProducts();
      handleCloseForm();
    } catch (err) {
      console.error('Error al crear producto:', err);
      
    }
  };

  //Función para actualizar producto
  const updateProduct = async (updatedProduct) => {
    try {
      //Preparar los datos en el formato correcto para la API
      const productData = {
        IdProducto: updatedProduct.idProducto,
        NombreProducto: updatedProduct.NombreProducto || updatedProduct.nombreProducto,
        PrecioProducto: updatedProduct.PrecioProducto || updatedProduct.precioProducto,
        FechaVencimiento: updatedProduct.FechaVencimiento || updatedProduct.fechaVencimiento,
        comentario: updatedProduct.comentario
      };

      const response = await axios.put(
        `https://localhost:7035/api/Productos/${updatedProduct.idProducto}`, 
        productData
      );
      console.log('Producto actualizado:', response.data);
      
      //Recargar la lista de productos
      await fetchProducts();
      handleCloseForm();
      
      //Limpiar la búsqueda después de actualizar
      clearSearch();
    } catch (err) {
      handleCloseForm();
      console.error('Error al actualizar producto:', err);
      setSearchError('Error al buscar actualizar: ' + err.message); // Mostrar errores
    }
  };

  //Nueva función para eliminar producto
  const deleteProduct = async (productId) => {
    //onfirmación antes de eliminar
    const confirmDelete = window.confirm(
      `¿Estás seguro de que deseas eliminar el producto "${foundProduct?.nombreProducto}" (ID: ${productId})?`
    );
    
    if (!confirmDelete) {
      return;
    }

    try {
      const response = await axios.delete(`https://localhost:7035/api/Productos/${productId}`);
      console.log('Producto eliminado:', response.data);
      
      //Recargar la lista de productos
      await fetchProducts();
      
      //Limpiar la búsqueda después de eliminar
      clearSearch();
      
      //Cerrar modal si está abierto
      if (openView) {
        handleCloseView();
      }
      
      //Mostrar mensaje de éxito con operado ? para validaciones. 
      alert(`Producto "${foundProduct?.nombreProducto}" eliminado exitosamente`);
      
    } catch (err) {
      console.error('Error al eliminar producto:', err);
      if (err.response && err.response.status === 404) {
        alert('El producto ya no existe o no se encontró');
      } else {
        handleCloseView();
        alert('Error al eliminar el producto: ' + err.message);
        setSearchError('Error al eliminarr ' + err.message); // Mostrar errores
      }
    }
  };

  //Funciones para manejar modales
  const handleOpenForm = () => {
    setOpenForm(true);
    setEditingProduct(null);
  };

  const handleCloseForm = () => {
    setOpenForm(false);
    setEditingProduct(null);
  };

  const handleCloseView = () => {
    setViewingProduct(null);
    setOpenView(false);
  };

  //Función para abrir el formulario en modo edición
  const handleEditProduct = () => {
    if (foundProduct) {
      setEditingProduct(foundProduct);
      setOpenForm(true);
      setOpenView(false); //Cerrar el modal de vista
    }
  };

  //función para manejar eliminación de producto
  const handleDeleteProduct = () => {
    if (foundProduct) {
      deleteProduct(foundProduct.idProducto);
    }
  };

  //unción para limpiar la búsqueda
  const clearSearch = () => {
    setSearchId('');
    setSearchError(null);
    setFoundProduct(null);
  };

  //Cargar productos al iniciar
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}> {/* maxWidth ancho maximo y repsonsivo y sx por margin top de 4 unidades */}
      <Stack spacing={3}>
        <Typography variant="h3" align="center" gutterBottom>
          Gestión de Productos
        </Typography>

        {/* Botón para agregar producto -------> afuera del cuadro de búsqueda
        <Button 
          variant="contained" 
          color="primary" 
          sx={{ mb: 3, alignSelf: 'flex-start' }}
          onClick={handleOpenForm}
        >
          Agregar Producto (+)
        </Button>*/}

        {/* Sección de búsqueda por ID */}
        <Box sx={{ 
          border: '1px solid #ccc', 
          padding: 2, 
          borderRadius: 1,
          backgroundColor: '#f9f9f9' 
        }}>
          <Typography variant="h6" gutterBottom>Operaciones</Typography>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <TextField
              type="number"
              label="ID del producto"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              size="small"
              sx={{ width: 200 }}
            />
            <Button 
              variant="contained" 
              color="primary" 
              sx={{ mb: 3, alignSelf: 'flex-start' }}
              onClick={handleOpenForm}
            >
              Agregar Producto (+)
            </Button>
            <Button 
              variant="contained"
              onClick={searchProductById}
              disabled={searchLoading}
            >
              {searchLoading ? 'Buscando...' : 'Buscar'}
            </Button>
            <Button 
              variant="outlined"
              onClick={clearSearch}
            >
              Limpiar
            </Button>
            {/*Botones para editar y eliminar, solo visibles si se encontró un producto----->extra
            {foundProduct && (
              <>
                <Button 
                  variant="contained"
                  color="warning"
                  onClick={handleEditProduct}
                >
                  Editar Producto
                </Button>
                <Button 
                  variant="contained"
                  color="error"
                  onClick={handleDeleteProduct}
                >
                  Eliminar Producto
                </Button>
              </>
            )}
              */}
          </Stack>

          {searchError && (
            <Box sx={{ color: 'error.main', mt: 1 }}>
              {searchError}
              No se pudo encontrar el producto.
            </Box>
          )}

          {/* Mostrar información básica del producto encontrado ----->informacion extra
          {foundProduct && !searchError && (
            <Box sx={{ 
              mt: 2, 
              p: 2, 
              backgroundColor: '#e8f5e8', 
              borderRadius: 1,
              border: '1px solid #4caf50'
            }}>
              <Typography variant="body2" color="success.main">
                ✓ Producto encontrado: <strong>{foundProduct.nombreProducto}</strong> (ID: {foundProduct.idProducto})
              </Typography>
            </Box>
          )}
          */}
        </Box>

        {/* Componente de lista de productos */}
        <ProductList 
          products={products}
          loading={loading}
          error={error}
          onRetry={fetchProducts}
        />

        {/* Modal para el formulario de productos, open: booleano que controla si esta abierto, onClose: ejecuta al cerrar */}
        <Modal open={openForm} onClose={handleCloseForm}>
          <Box sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
          }}>
            <ProductosForm 
              handleClose={handleCloseForm}
              addProduct={addProduct}
              editingProduct={editingProduct}
              updateProduct={updateProduct}
            />
          </Box>
        </Modal>

        {/* Modal para ver detalles del producto */}
        <Modal open={openView} onClose={handleCloseView}>
          <Box sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
            border: '2px solid #000'
          }}>
            <ViewProductoModal producto={viewingProduct} />
            {/*botones de editar y eliminar también en el modal de vista */}
            {viewingProduct && (
              <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: 2 }}>
                <Button 
                  variant="contained"
                  color="warning"
                  onClick={handleEditProduct}
                >
                  Editar Producto
                </Button>
                <Button 
                  variant="contained"
                  color="error"
                  onClick={handleDeleteProduct}
                >
                  Eliminar Producto
                </Button>
              </Box>
            )}
          </Box>
        </Modal>

      </Stack>
    </Container>
  );
}

export default App;