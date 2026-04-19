import { Router } from "express";
import {
    createPassword,
    updatePassword,
    login

} from "../controllers/userController.js";

const router = Router();


router.post("/user",createPassword );
router.put("/user/:id", updatePassword);
router.post("/login", login);

export default router;
