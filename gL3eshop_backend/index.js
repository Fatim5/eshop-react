import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import produitRouter from './routers/produitRoutes.js'
import commandeRouter from './routers/commandeRoutes.js'
import paiementRouter from "./routers/PaiementRoutes.js";
import livraisonRouter from "./routers/LivraisonRoutes.js";
import userRouter from './routers/UserRoutes.js'
import detailsCommandeRouter from './routers/detailsCommandeRoutes.js'

dotenv.config()
    const app = express()

    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    
    app.use(produitRouter);
    app.use(commandeRouter);
    app.use(detailsCommandeRouter);
    app.use(paiementRouter);
    app.use(livraisonRouter);
    app.use(userRouter);

    app.get("/", (req, res) => {
        res.json({
            msg: "Eshop backend",
        })
    })

    const PORT = process.env.APP_PORT || 4000
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })




