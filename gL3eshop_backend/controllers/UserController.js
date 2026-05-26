import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export default class UserController {
  

    // INSCRIPTION
    signup = async (req, res) => {

        try {

            const {
                username,
                email,
                password,
            } = req.body;

            // vérifier email
            const userExist = await prisma.user.findUnique({
                where: { email }
            });

            if (userExist) {

                return res.status(400).json({
                    message: "Utilisateur existe déjà"
                });

            }

            // vérifier username
            const usernameExist = await prisma.user.findUnique({
                where: { username }
            });

            if (usernameExist) {

                return res.status(400).json({
                    message: "Nom utilisateur déjà utilisé"
                });

            }

            // hash password
            const hashPassword = await bcrypt.hash(password, 10);

            // création user
            const user = await prisma.user.create({
                data: {
                    username,
                    email,
                    password: hashPassword,
                }
            });

            // token
            const token = jwt.sign(
                { id: user.id },
                "SECRET_KEY"
            );

            res.json({
                user,
                token
            });

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    };

    // CONNEXION
    signin = async (req, res) => {

        try {

            const { username, password } = req.body;

            // chercher user
            const user = await prisma.user.findUnique({
                where: { username }
            });

            if (!user) {

                return res.status(404).json({
                    message: "Utilisateur introuvable"
                });

            }

            // comparer password
            const validPassword = await bcrypt.compare(
                password,
                user.password
            );

            if (!validPassword) {

                return res.status(401).json({
                    message: "Mot de passe incorrect"
                });

            }

            // token
            const token = jwt.sign(
                { id: user.id },
                "SECRET_KEY"
            );

            res.json({
                user,
                token
            });

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    };

    forgotPassword = async (req, res) => {
        try {

            const { username, email } = req.body;

            const user = await prisma.user.findFirst({
                where: {
                    username,
                    email
                }
            });

            if (!user) {
                return res.status(404).json({
                    message: "Utilisateur introuvable"
                });
            }

            // 🔥 générer nouveau mot de passe automatique
            const newPassword = Math.random().toString(36).slice(-8);

            const hashPassword = await bcrypt.hash(newPassword, 10);

            await prisma.user.update({
                where: { id: user.id },
                data: {
                    password: hashPassword
                }
            });

            res.json({
                message: "Nouveau mot de passe généré",
                newPassword // (TP seulement, en vrai on envoie par mail)
            });

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    };

    // DECONNEXION
    signout = async (req, res) => {

        res.json({
            message: "Déconnexion réussie"
        });

    };

    getUser = async (req, res) => {
        try {
            const { id } = req.params;

            const user = await prisma.user.findUnique({
                where: { id: Number(id) }
            });

            if (!user) {
                return res.status(404).json({
                    message: "Utilisateur introuvable"
                });
            }

            res.json({ user });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    updateUser = async (req, res) => {

        try {

            const { id } = req.params;

            const {
                username,
                firstname,
                lastname,
                tel,
                Adresse,
                avatar,
                password
            } = req.body;

            const data = {
                username,
                firstname,
                lastname,
                tel,
                Adresse,
                avatar
            };

            // modifier password si rempli
            if (password && password !== "") {

                data.password = await bcrypt.hash(
                    password,
                    10
                );

            }

            const user = await prisma.user.update({
                where: {
                    id: Number(id)
                },
                data
            });

            res.json({
                message: "Compte mis à jour",
                user
            });

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    };

}