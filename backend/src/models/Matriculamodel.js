import { Schema, model } from 'mongoose';

const MatriculaSchema = new Schema({
  student_id: {
    type: Schema.Types.ObjectId,
    ref: 'Estudiante',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  paymentDate: {
    type: Date,
    required: true
  }, 
  method: {
    type: String,
    required: true
  }, 
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  }, 
  referenceNumber: {
    type: String,
    required: true,
    unique: true
  }
});

export const MatriculaModel = model('Matricula', MatriculaSchema);