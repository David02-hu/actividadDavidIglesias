import { Schema, model } from 'mongoose';

const MateriasSchema = new Schema({
  subjectName: {
    type: String,
    required: true,
    unique: true
  },
  teacher_id: {
    type: Schema.Types.ObjectId,
    ref: 'Profesor',
    required: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
});

export const MateriasModel = model('Materia', MateriasSchema);