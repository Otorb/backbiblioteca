import { Router } from "express";
import {
  createBook,
  getBook,
  getBookId,
  updateBook,
  deleteBook,
} from "../controllers/book.js";

const router = Router();

router.get("/book", getBook);
router.get("/book/:id", getBookId);
router.post("/book", createBook);
router.put("/book/:id", updateBook);
router.delete("/book/:id", deleteBook);

export default router;
