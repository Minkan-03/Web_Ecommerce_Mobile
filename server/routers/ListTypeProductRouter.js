import express from "express";
import {
  createNewTypeProduct,
  deleteTypeProduct,
  getAllTypeProduct,
} from "../controllers/ListTypeProductController.js";
import { upload } from "../utils/until.js";

const ListTypeProductRouter = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Type Products
 *     description: Type Product management endpoints
 */

/**
 * @swagger
 * /typeList/:
 *   get:
 *     tags:
 *       - Type Products
 *     summary: Get all product types
 *     description: Retrieve a list of all product types stored in the database.
 *     responses:
 *       200:
 *         description: A list of all product types
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: "61234abcdef12345"
 *                   name:
 *                     type: string
 *                     example: "Electronics"
 *                   img:
 *                     type: string
 *                     example: "https://cloudinary.com/sample-image-url"
 *                   cloudinary_id:
 *                     type: string
 *                     example: "sample_cloudinary_id"
 *       500:
 *         description: Internal server error
 */
ListTypeProductRouter.get("/", getAllTypeProduct);

/**
 * @swagger
 * /typeList/create:
 *   post:
 *     tags:
 *       - Type Products
 *     summary: Create a new product type
 *     description: Upload an image and create a new product type with an associated name.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the product type
 *                 example: "Furniture"
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Image file for the product type
 *     responses:
 *       200:
 *         description: Successfully created a new product type
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: "61234abcdef12345"
 *                 name:
 *                   type: string
 *                   example: "Furniture"
 *                 img:
 *                   type: string
 *                   example: "https://cloudinary.com/sample-image-url"
 *                 cloudinary_id:
 *                   type: string
 *                   example: "sample_cloudinary_id"
 *       500:
 *         description: Internal server error
 */
ListTypeProductRouter.post("/create", upload.single("image"), createNewTypeProduct);

/**
 * @swagger
 * /typeList/delete/{id}:
 *   delete:
 *     tags:
 *       - Type Products
 *     summary: Delete a product type by ID
 *     description: Deletes a product type by its ID, also removes the image from Cloudinary.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "61234abcdef12345"
 *         description: The ID of the product type to delete
 *     responses:
 *       200:
 *         description: Successfully deleted the product type
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "deleted type product"
 *       404:
 *         description: Product type not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "product not found"
 *       500:
 *         description: Internal server error
 */
ListTypeProductRouter.delete("/delete/:id", deleteTypeProduct);

export default ListTypeProductRouter;
  