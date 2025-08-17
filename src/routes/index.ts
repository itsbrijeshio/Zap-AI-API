import { Router } from "express";
import Controller from "../controllers";

const router = Router();

const { handleConversation } = new Controller();

// conversation route
router.post("/conversation", handleConversation);

export default router;
