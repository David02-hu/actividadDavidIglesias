import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

import { ProfesoresModel } from "../models/Profesoresmodel.js";


// MOSTRAR PROFESORES

export const getProfesores = async (req, res) => {

    try {

        const profesores =

            await ProfesoresModel.find();

        res.json(profesores);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// para crear al maestro 

export const createProfesor = async (req, res) => {

    try {

        const {

            name,

            lastName,

            email,

            password,

            phone,

            hireDate

        } = req.body;


        // para validad el correo 

        const existe =

            await ProfesoresModel.findOne({

                email

            });

        if (existe) {

            return res.status(400).json({

                message: "Correo ya registrado"

            });

        }


        // incriptado 

        const passwordHash =

            await bcrypt.hash(password, 10);


        // crear maestro 

        await ProfesoresModel.create({

            name,

            lastName,

            email,

            password: passwordHash,

            phone,

            hireDate

        });

        res.json({

            message: "Profesor creado"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// actualizar maestro

export const updateProfesor = async (req, res) => {

    try {

        await ProfesoresModel.findByIdAndUpdate(
req.params.id,

            req.body

        );

        res.json({

            message: "Profesor actualizado"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// para eliminar al maestro 

export const deleteProfesor = async (req, res) => {

    try {

        await ProfesoresModel.findByIdAndDelete(
req.params.id

        );

        res.json({

            message: "Profesor eliminado"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// login para el maestro 

export const loginProfesor = async (req, res) => {

    try {

        const { email, password } = req.body;


        // se busca

        const usuario =

            await ProfesoresModel.findOne({

                email

            });

        if (!usuario) {

            return res.status(404).json({

                message: "Profesor no encontrado"

            });

        }


        // la validacion 

        const validarPassword =

            await bcrypt.compare(

                password,

                usuario.password

            );

        if (!validarPassword) {

            return res.status(400).json({

                message: "Contraseña incorrecta"

            });

        }


        // token 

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
 