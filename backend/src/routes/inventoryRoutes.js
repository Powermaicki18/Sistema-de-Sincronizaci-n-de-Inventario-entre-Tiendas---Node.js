import express from "express";
import apiKeyAuth from "../middleware/apiKeyAuth.js";

const router = express.Router();

router.post(
    "/report-stock",
    apiKeyAuth,
    (req, res) => {

        res.status(200).json({

            success: true,

            message: "Authentication successful",

            store: req.auth

        });

    }
);

export default router;