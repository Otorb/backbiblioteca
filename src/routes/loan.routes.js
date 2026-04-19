import { Router } from "express";
import {
  createLoan,
  returnLoan,
  getLoanHistory,
  getActiveLoans,
  getLoansByBook,
  getLoansByUser,
} from "../controllers/loan.js";

const router = Router();

router.get("/loan", getLoanHistory);
router.get("/loan/book/:bookId", getLoansByBook);
router.put("/loan/:id", returnLoan);
router.post("/loan", createLoan);
router.get("/loan/active", getActiveLoans);
router.get("/loan/user/:userId", getLoansByUser);

export default router;
