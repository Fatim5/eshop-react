import { PrismaClient } from "@prisma/client";

export default class PaiementController {

    prisma = new PrismaClient();

    // Créer un paiement
    createPaiement = async (req, res) => {

        try {

            const {
                commandeId,
                montant,
                methode
            } = req.body;

            if (!commandeId || !montant || !methode) {

                return res.status(400).json({
                    status: false,
                    message: "Données manquantes"
                });

            }

            // vérifier commande
            const commande = await this.prisma.commande.findUnique({

                where: {
                    id: Number(commandeId)
                }

            });

            if (!commande) {

                return res.status(404).json({
                    status: false,
                    message: "Commande introuvable"
                });

            }

            // créer paiement
            const paiement = await this.prisma.paiement.create({

                data: {

                    commandeId: Number(commandeId),

                    montant: parseFloat(montant),

                    methode,

                    status: "Payé"

                }

            });

            // mettre commande à jour
            await this.prisma.commande.update({

                where: {
                    id: Number(commandeId)
                },

                data: {
                    status: "Payée"
                }

            });

            res.status(201).json({

                status: true,

                message: "Paiement effectué avec succès",

                data: paiement

            });

        } catch (error) {

            console.log(error);

            res.status(500).json({

                status: false,

                message: error.message

            });

        }

    };

    // récupérer tous les paiements
    getPaiements = async (req, res) => {

        try {

            const paiements = await this.prisma.paiement.findMany({

                include: {
                    commande: true
                }

            });

            res.status(200).json({

                status: true,

                data: paiements

            });

        } catch (error) {

            console.log(error);

            res.status(500).json({

                status: false,

                message: error.message

            });

        }

    };



  findPaiement = async (req, res) => {

    const { id } = req.params;

    try {

      const paiement = await this.prisma.paiement.findUnique({
        where: {
          id: Number(id)
        }
      });

      if (paiement) {

        res.status(200).json({
          status: true,
          data: paiement
        });

      } else {

        res.status(404).json({
          status: false,
          msg: "Paiement introuvable"
        });

      }

    } catch (error) {

      console.error(error);

      res.status(500).json({
        status: false,
        msg: "Erreur serveur"
      });

    }
  };

  updatePaiement = async (req, res) => {

    const { id } = req.params;
    const data = req.body;

    try {

      await this.prisma.paiement.update({
        where: {
          id: Number(id)
        },
        data: data
      });

      res.status(200).json({
        status: true,
        msg: "Paiement modifié avec succès"
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        status: false,
        msg: "Erreur serveur"
      });

    }
  };

  deletePaiement = async (req, res) => {

    const { id } = req.params;

    try {

      await this.prisma.paiement.delete({
        where: {
          id: Number(id)
        }
      });

      res.status(200).json({
        status: true,
        msg: "Paiement supprimé avec succès"
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        status: false,
        msg: "Erreur serveur"
      });

    }
  };

}