import { Schema, model } from 'mongoose';

const ProfesoresSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  }, 
  hireDate: {   
    type: Date,
    required: true
  },
  isVerified: {
    type: Boolean,
    default: false
  }, 
  loginAttempts: {
    type: Number,
    default: 0
  },
  timeOut: {
    type: Date,
    default: null
  }
});

export const ProfesoresModel = model('Profesor', ProfesoresSchema);