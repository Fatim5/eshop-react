import { PrismaClient } from "@prisma/client";

export default class CommandeController {
    prisma = new PrismaClient();

    createCommande = async (req, res) => {

        const { userId, produits } = req.body;

        if (!req.body) {
            return res.status(400).json({
                status: false,
                message: "Body vide (req.body est undefined)"
            });
        }

        if (!userId) {
            return res.status(400).json({
                status: false,
                message: "userId manquant"
            });
        }

        if (!produits) {
            return res.status(400).json({
                status: false,
                message: "produits manquant"
            });
        }

        if (!Array.isArray(produits)) {
            return res.status(400).json({
                status: false,
                message: "produits doit être un tableau"
            });
        }

        if (produits.length === 0) {
            return res.status(400).json({
                status: false,
                message: "produits est vide"
            });
        }

        try {

            console.log(req.body);

            const total = produits.reduce(
                (acc, curr) =>
                    acc + parseFloat(curr.prix) * parseInt(curr.quantite),
                0
            );
            console.log("BODY =", req.body);
            const commande = await this.prisma.commande.create({

                data: {

                    userId: parseInt(userId),

                    total: total.toString(),

                    status: "En cours",

                    DetailsCommandes: {

                        create: produits.map((p) => ({

                            produitId: parseInt(p.produitId),

                            quantite: parseInt(p.quantite),

                            prix: parseFloat(p.prix).toString()

                        }))

                    }

                },

                include: {
                    DetailsCommandes: true
                }

            });

            res.status(201).json({
                status: true,
                message: "Commande créée avec succès",
                data: commande
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                status: false,
                message: error.message
            });
            console.log("ERREUR =", error);
        }

    };
    
    getCommandes = async (req, res) => {
        try {
            const commandes = await this.prisma.commande.findMany({
            include: {
            DetailsCommandes: {
                include: {
                    produit: true
                }
            },
            user: true
            }
        });
        res.status(200).json({
            status: true,
            data: commandes
        });
        } catch (error) {
            console.error("Erreur lors de la récupération des commandes:", error);
            res.status(500).json({ status: false, message: "Internal Server Error" });
        }
    };

    findCommande = async (req, res) => {
        const data = req.params;
        /**
         * Vérifie si toutes les propriétés du corps de la requête ne sont pas vides
         * @type {boolean}
         */
        if (Object?.values(data).some((value) => !!value)) {
            res.status(404).json({ status: false, message: "Aucune donnée reçue" });
        } else {
            try {
                const { element } = data;
                const commande = await this.prisma.commande.findFirst({
                    where: {
                        OR: [
                            {
                                id: {
                                equals: Number(element),
                                }
                            },
                            {
                                num: {
                                equals: element,
                                },
                            }
                        ],
                    },
                });
                if(commande) {
                    res.status(200).json({
                        status: true,
                        data: commande,
                    });
                } else {
                    res
                        .status(404)
                        .json({ status: false, msg: "Cette commande n'existe pas" });
                }
            } catch (error) {
                console.error("Erreur lors de la requête à la base de données:", error);
                res
                .status(500)
                .json({ status: false, message: "Erreur interne du serveur" });
            }
        } 
    };

    updateCommande = async (req, res) => {
        const data = req.body;
        const { id } = req.params;

        if (!data || Object.keys(data).length === 0) {
            return res.status(400).json({
                status: false,
                message: "Aucune donnée reçue"
            });
        }

        try {
            const commande = await this.prisma.commande.findUnique({
                where: { id: Number(id) }
            });

            if (!commande) {
                return res.status(404).json({
                    status: false,
                    message: "Cette commande n'existe pas"
                });
            }

            const updatedCommande = await this.prisma.commande.update({
                where: { id: Number(id) },
                data: data
            });

            res.status(200).json({
                status: true,
                message: `Commande ${id} mise à jour avec succès`,
                data: updatedCommande
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                status: false,
                message: "Internal Server Error"
            });
        }
    };


    deleteCommande = async (req, res) => {
        const data = req.params;
        /**
         * Vérifie si toutes les propriétés du corps de la requête ne sont pas vides
         * @type {boolean}
         */
        if (Object.values(data).some((value) => !!value)) {
            const { id } = data;
            try {
                const commande = await this.prisma.commande.findUnique({
                    where: {
                        id: Number(id)
                    },
                });
                if(commande) {
                    await this.prisma.commande.delete({
                        where: { id: Number(id) },
                    });
                    res.status(200).json({
                        status: true,
                        message: `Commande ${id} supprimée avec succès`
                    });
                } else {
                    res
                        .status(404)
                        .json({ status: false, msg: "Cette commande n'existe pas" });
                }
            } catch (error) {
                console.error("Erreur lors de la suppression de la commande:", error);
                res.status(500).json({ status: false, message: "Internal Server Error" });
            }
        } else {
            res.status(404).json({ status: false, message: "Aucune donnée reçue" });
        }
    }; 
}