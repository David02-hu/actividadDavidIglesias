import {Schema, model} from 'mongoose';

const EstudiantesSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true,
    unique: true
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
  birthDate: {
    type: Date,
    required: true
  },
  speciality_id: {
    type: Schema.Types.ObjectId,
    ref: 'Especialidad',
  },
  carnet: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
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

export const EstudiantesModel = model('Estudiante', EstudiantesSchema);