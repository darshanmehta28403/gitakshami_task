const express = require('express');
const userController = require('./../controllers/userController');

const userRoutes = express.Router();

userRoutes.get('/',userController.getAllUser);
userRoutes.get('/:id',userController.getById);
userRoutes.post('/',userController.createUser);
userRoutes.put('/:id',userController.updateUser);
userRoutes.delete('/:id',userController.deleteUser);

module.exports = userRoutes;