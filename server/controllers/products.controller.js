// IMPORT DATABASE CONNECTION
import prisma from "../lib/prisma.js";


// GET ALL PRODUCTS
// --------------------------------------------------

export const getProducts = async (req, res) => {

  try {

    // fetch all products from database
    const products = await prisma.product.findMany();

    // send products as JSON
    res.json(products);

  } catch (error) {

    // server/database error
    res.status(500).json({
      error: error.message,
    });

  }

};


// CREATE PRODUCT
// --------------------------------------------------

export const createProduct = async (req, res) => {

  try {

    // extract incoming JSON data
    const {
      sku,
      name,
      category,
      purchasePrice,
      sellingPrice,
      stockQty,
    } = req.body;


    // VALIDATION
    // --------------------------------------------------

    // if sku or name missing
    if (!sku || !name) {

      // stop request immediately
      return res.status(400).json({
        error: "SKU and Name are required",
      });

    }


    // CREATE PRODUCT IN DATABASE
    // --------------------------------------------------

    const product = await prisma.product.create({

      data: {
        sku,
        name,
        category,
        purchasePrice,
        sellingPrice,
        stockQty,
      },

    });


    // SUCCESS RESPONSE
    // --------------------------------------------------

    res.status(201).json(product);

  } catch (error) {

    // server/database error
    res.status(500).json({
      error: error.message,
    });

  }

};