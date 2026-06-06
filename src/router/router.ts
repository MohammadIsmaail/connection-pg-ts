import express from "express"
import { deleteDataMiddleware, getDataMiddleware, postDataMiddleware, putDataMiddleware } from "../middleware/middleware";
const router = express.Router()

router.get("/gets",getDataMiddleware)
router.post("/create", postDataMiddleware)
router.put("/getsa",putDataMiddleware)
router.delete("/getsaa",deleteDataMiddleware)

export default router;