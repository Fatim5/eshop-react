import express from "express";
import LivraisonController from "../controllers/LivraisonController.js";

const livraisonRouter = express.Router();

const livraisonController = new LivraisonController();

livraisonRouter.get("/livraisons", livraisonController.getLivraisons);

livraisonRouter.get("/livraisons/:id", livraisonController.findLivraison);

livraisonRouter.post("/livraisons", livraisonController.createLivraison);

livraisonRouter.put("/livraisons/:id", livraisonController.updateLivraison);

livraisonRouter.delete("/livraisons/:id", livraisonController.deleteLivraison);

export default livraisonRouter;