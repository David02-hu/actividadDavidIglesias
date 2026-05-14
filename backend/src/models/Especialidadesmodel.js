import { Schema, model } from 'mongoose';

const EspecialidadesSchema = new Schema({
  specialtyName: {
    type: String,
    required: true,
    unique: true
  }, 
  isAvailable: {
    type: Boolean,
    default: true
  }
});

export const EspecialidadesModel = model('Especialidad', EspecialidadesSchema);