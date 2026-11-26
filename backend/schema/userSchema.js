const mongoose = require('mongoose');

let user = new mongoose.Schema({
  employeeCode:{
    type: String,
    unique: true,
    require: true
  },
  employeeName:{
    type: String,
    require: true,
    trim: true
  },
  email:{
    type: String,
    require: true,
    trim: true
  },
  mobile:{
    type: String,
    require: true,
    trim: true,
    maxLength: 10,
    minLength: 10
  },
  department:{
    type: String,
    require: true,
    trim: true
  },
  status:{
    type: String,
    require: true,
    trim: true
  }
},{timestamps: true})

let userSchema = mongoose.model('users',user);

module.exports = userSchema;