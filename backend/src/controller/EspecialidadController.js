import { EspecialidadesModel } from "../models/Especialidadesmodel";    
//Select
export const getEspecialidades = async (req, res) => {
  try {
    const especialidades = await EspecialidadesModel.find();
    res.json(especialidades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//actualizar
export const updateEspecialidad = async (req, res) => {
  try {
    const especialidad = await EspecialidadesModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(especialidad);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};  

//borrar
export const deleteEspecialidad = async (req, res) => {
  try { 
    const especialidad = await EspecialidadesModel.findByIdAndDelete(req.params.id);
    res.json(especialidad);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};          