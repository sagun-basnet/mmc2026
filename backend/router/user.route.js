import express from "express";
import {
  deleteUser,
  editUser,
  getSingleUser,
  getUser,
  postUser,
  updateProfile,
} from "../controllers/user.js";
import { isAdmin, isAuth, isSuperAdmin } from "../middleware/authMiddleware.js";
import upload from "../middleware/multerConfig.js";

const route = express.Router();

route.get("/get-user", getUser);
route.get("/get-single-user/:id", isAuth, isAdmin, getSingleUser);
route.post("/post-user", isAuth, isSuperAdmin, postUser);
route.delete("/delete-user/:id", deleteUser);
route.put("/edit-user/:id", editUser);
route.put("/edit-profile/:id", upload.array("image", 10), updateProfile);

export default route;
