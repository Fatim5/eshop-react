import { PrismaClient } from "@prisma/client";

export default class LivraisonController {

    prisma = new PrismaClient();

    // créer livraison
    createLivraison = async (req, res) => {

        try {

            const {
                commandeId,
                adresse,
                ville,
                pays
            } = req.body;

            if (!commandeId || !adresse) {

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

            // créer livraison
            const livraison = await this.prisma.livraison.create({

                data: {

                    commandeId: Number(commandeId),

                    adresse,

                    ville,

                    pays,

                    status: "En attente"

                }

            });

            res.status(201).json({

                status: true,

                message: "Livraison enregistrée",

                data: livraison

            });

        } catch (error) {

            console.log(error);

            res.status(500).json({

                status: false,

                message: error.message

            });

        }

    };

    // récupérer livraisons
    getLivraisons = async (req, res) => {

        try {

            const livraisons = await this.prisma.livraison.findMany({

                include: {
                    commande: true
                }

            });

            res.status(200).json({

                status: true,

                data: livraisons

            });

        } catch (error) {

            console.log(error);

            res.status(500).json({

                status: false,

                message: error.message

            });

        }

    };



  findLivraison = async (req, res) => {

    const { id } = req.params;

    try {

      const livraison = await this.prisma.livraison.findUnique({
        where: {
          id: Number(id)
        }
      });

      if (livraison) {

        res.status(200).json({
          status: true,
          data: livraison
        });

      } else {

        res.status(404).json({
          status: false,
          msg: "Livraison introuvable"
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

  updateLivraison = async (req, res) => {

    const { id } = req.params;
    const data = req.body;

    try {

      await this.prisma.livraison.update({
        where: {
          id: Number(id)
        },
        data: data
      });

      res.status(200).json({
        status: true,
        msg: "Livraison modifiée avec succès"
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        status: false,
        msg: "Erreur serveur"
      });

    }
  };

  deleteLivraison = async (req, res) => {

    const { id } = req.params;

    try {

      await this.prisma.livraison.delete({
        where: {
          id: Number(id)


        }
      });

      res.status(200).json({
        status: true,
        msg: "Livraison supprimée avec succès"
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
