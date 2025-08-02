const express = require('express');

const userController = require('./controllers/userController');
const productController=require('./controllers/productController');

const jwtMiddleware = require('./middleware/jwtMiddleware');

const route = new express.Router();

route.post('/register', userController.registerController);
route.post('/login', userController.loginController);
route.post('/add-product',jwtMiddleware,productController.addProductController)
route.get('/view-user-products', jwtMiddleware, productController.getProductController);
route.delete('/delete-product/:productId', jwtMiddleware, productController.deleteProductController);
route.put('/update-product/:id', jwtMiddleware, productController.updateProductController)



module.exports = route;