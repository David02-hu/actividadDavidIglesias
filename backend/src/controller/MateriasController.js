import { MateriasModel } from "../models/Materiasmodel";

//Select
export const getMaterias = async (req, res) => {
  try { 
    const materias = await MateriasModel.find();
    res.json(materias);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Insert
export const createMateria = async (req, res) => {
  try { 
    const materia = new MateriasModel(req.body);
    await materia.save();
    res.status(201).json(materia);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//actualizar
export const updateMateria = async (req, res) => {
  try {
    const materia = await MateriasModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(materia);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//borrar
export const deleteMateria = async (req, res) => {
  try {
    const materia = await MateriasModel.findByIdAndDelete(req.params.id);
    res.json(materia);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};