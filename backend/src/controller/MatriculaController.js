import MatriculasModel from '../models/MatriculasModel.js';

//Select
export const getMatriculas = async (req, res) => {
  try { 
    const matriculas = await MatriculasModel.find();
    res.json(matriculas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Insert
export const createMatricula = async (req, res) => {
  try { 
    const matricula = new MatriculasModel(req.body);
    await matricula.save();
    res.status(201).json(matricula);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//actualizar
export const updateMatricula = async (req, res) => {
  try {
    const matricula = await MatriculasModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(matricula);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//borrar
export const deleteMatricula = async (req, res) => {
  try {
    const matricula = await MatriculasModel.findByIdAndDelete(req.params.id);
    res.json(matricula);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};