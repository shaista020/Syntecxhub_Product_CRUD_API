const express = require("express");
const router = express.Router();
const { route } = require("../../user-crud-api/routes/userRoutes");
const productController = require("../controllers/productController");

router.post('/products', productController.createProduct)
router.get('/products', productController.getProducts);
router.get('/products/:id', productController.getProductsById);
router.put('/products/:id', productController.updateProduct);
router.delete('/products/:id', productController.deleteProduct);

module.exports = router;   