const userService = require('./../services/userService');

const getAllUser = async(req, res) =>{
  try {
    let user = await userService.getAll();
    return res.status(200).json({message: "Got Succesfully", data: user});
  } catch (error) {
    console.log(error);
  }
}

const getById = async(req, res) =>{
  try {
    let user = await userService.getUserById(req.params.id);
    if(!user){
      return res.status(404).json({message: "User Not Found"});
    }
    return res.status(200).json({message: "Got Succesfully", data: user});
  } catch (error) {
    console.log(error);
  }
}

const createUser = async(req, res) =>{
  try {
    let user = await userService.createUser(req.body);
    return res.status(200).json({message: "Created Succesfully", data: user});
  } catch (error) {
    console.log(error);
  }
}

const updateUser = async(req, res) =>{
  try {
    let user = await userService.getUserById(req.params.id);
    if(!user){
      return res.status(404).json({message: "User Not Found"});
    }
    let result = await userService.updateUser(req.params.id, req.body);
    return res.status(200).json({message: "Updated Succesfully", data: result});
  } catch (error) {
    console.log(error);
  }
}

const deleteUser = async(req, res) =>{
  try {
    let user = await userService.getUserById(req.params.id);
    if(!user){
      return res.status(404).json({message: "User Not Found"});
    }
    let result = await userService.deleteUser(req.params.id);
    return res.status(200).json({message: "Deleted Succesfully", data: result});
  } catch (error) {
    console.log(error);
  }
}

module.exports = {getAllUser, getById, createUser, updateUser, deleteUser}

