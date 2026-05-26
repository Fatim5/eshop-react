import express from "express";
import PaiementController from "../controllers/PaiementController.js";

const paiementRouter = express.Router();

const paiementController = new PaiementController();

paiementRouter.get("/paiements", paiementController.getPaiements);

paiementRouter.get("/paiements/:id", paiementController.findPaiement);

paiementRouter.post("/paiements", paiementController.createPaiement);

paiementRouter.put("/paiements/:id", paiementController.updatePaiement);

paiementRouter.delete("/paiements/:id", paiementController.deletePaiement);

export default paiementRouter;