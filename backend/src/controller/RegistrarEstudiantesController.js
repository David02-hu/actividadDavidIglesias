import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

import { EstudiantesModel } from "../models/Estudiantesmodel.js";


// mustrar

export const getEstudiantes = async (req, res) => {

    try {

        const estudiantes = await EstudiantesModel.find();

        res.json(estudiantes);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// creaar 

export const createEstudiante = async (req, res) => {

    try {

        const {

            name,

            lastName,

            email,

            password,

            birthdate,

            carnet,

            phone

        } = req.body;

        // Validar el correoo

        const existe = await EstudiantesModel.findOne({

            email

        });

        if (existe) {

            return res.status(400).json({

                message: "Correo ya registrado"

            });

        }

        // incriptar 

        const passwordHash = await bcrypt.hash(

            password,

            10

        );

        await EstudiantesModel.create({

            name,

            lastName,

            email,

            password: passwordHash,

            birthdate,

            carnet,

            phone

        });

        res.json({

            message: "Estudiante creado"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// para actualizae 

export const updateEstudiante = async (req, res) => {

    try {

        await EstudiantesModel.findByIdAndUpdate(
req.params.id,

            req.body

        );

        res.json({

            message: "Estudiante actualizado"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// para eliminar

export const deleteEstudiante = async (req, res) => {

    try {

        await EstudiantesModel.findByIdAndDelete(
req.params.id

        );

        res.json({

            message: "Estudiante eliminado"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// logiin  

export const loginEstudiante = async (req, res) => {

    try {

        const { email, password } = req.body;

        const usuario = await EstudiantesModel.findOne({

            email

        });

        if (!usuario) {

            return res.status(404).json({

                message: "Usuario no encontrado"

            });

        }

        const validarPassword = await bcrypt.compare(

            password,

            usuario.password

        );

        if (!validarPassword) {

            return res.status(400).json({

                message: "Contraseña incorrecta"

            });

        }

        const token = jwt.sign(

            { id: usuario._id },

            "secreto",

            { expiresIn: "1d" }

        );

        res.json({

            message: "Login exitoso",

            token

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};
 