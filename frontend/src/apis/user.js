import { api } from "./axios"

export const getUser = async() =>{
  let user = await api.get('/users');
  return user.data.data;
};

export const postUser = async(data) =>{
  let user = await api.post('/users/',data);
  return user.data.data;
};