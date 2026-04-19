import { Router } from "express";
import {
  createPeople,
  getPeople,
  getPeopleId,
  updatePeople,
} from "../controllers/people.js";

const router = Router();

router.get("/people", getPeople);
router.get("/people/:id", getPeopleId);
router.post("/people", createPeople);
router.put("/people/:id", updatePeople);

export default router;
