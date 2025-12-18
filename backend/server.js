const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Estructura de datos mejorada para el Dashboard
let inventario = [
  { id: 1, producto: "MacBook M3 Pro", stock: 12, precio: 2500 },
  { id: 2, producto: "Monitor Studio Display", stock: 5, precio: 1600 },
  { id: 3, producto: "Magic Keyboard", stock: 0, precio: 199 }
];

// Obtener todos los productos
app.get('/api/items', (req, res) => {
  res.json(inventario);
});

// Crear nuevo producto con validación de números
app.post('/api/items', (req, res) => {
  const { producto, stock, precio } = req.body;
  
  const nuevo = { 
    id: Date.now(), 
    producto, 
    stock: Number(stock) || 0, 
    precio: Number(precio) || 0 
  };
  
  inventario.push(nuevo);
  res.status(201).json(nuevo);
});

// ELIMINAR producto (Crucial para que el botón ✕ de la UI funcione)
app.delete('/api/items/:id', (req, res) => {
  const { id } = req.params;
  inventario = inventario.filter(item => item.id != id);
  res.status(200).json({ message: "Producto eliminado" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Control de Inventario Backend corriendo en http://localhost:${PORT}`);
});