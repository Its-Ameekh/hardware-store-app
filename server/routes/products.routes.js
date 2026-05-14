// IMPORT EXPRESS
import express from "express";


// IMPORT CONTROLLER FUNCTIONS
import {
  getProducts,
  createProduct,
} from "../controllers/products.controller.js";


// CREATE ROUTER
const router = express.Router();


// GET ALL PRODUCTS
// --------------------------------------------------

// GET /products
router.get("/", getProducts);


// CREATE PRODUCT
// --------------------------------------------------

// POST /products
router.post("/", createProduct);


// EXPORT ROUTER
export default router;