const userSchema = require("./../../schema/userSchema");

const getAll = async () => {
  return await userSchema.find();
};

const getUserById = async (id) => {
  console.log(id);
  return await userSchema.findById(id);
};

const createUser = async (data) => {
  return await userSchema.create(data);
};

const updateUser = async (id, data) => {
  return await userSchema.findByIdAndUpdate(id, data);
};

const deleteUser = async (id) => {
  return await userSchema.findByIdAndDelete(id);
};

module.exports = {getAll, getUserById, createUser, updateUser, deleteUser}