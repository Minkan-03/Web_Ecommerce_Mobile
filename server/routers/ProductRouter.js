import express from 'express'
import {
  getAllProduct,
  filterProductByType,
  findProductById,
  AddProduct,
  DeleteProduct,
  CommentProduct,
  UpdateProduct,
  SearchProduct,
  paginationProduct,
  RateProduct,
  RepCommentProduct,
  BlogProduct,
  PinCommentProduct,
  filterProductByRandomField,
  getAllProductTypes,
} from "../controllers/ProductController.js";
import { isAuth, isAdmin } from "../utils/until.js";
import { upload } from "../utils/until.js";

const ProductRouter = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Products
 *     description: Product management endpoints
 */

/**
 * @swagger
 * /products:
 *   get:
 *     tags:
 *       - Products
 *     summary: Get all products
 *     description: Retrieve a list of all available products.
 *     responses:
 *       200:
 *         description: A JSON array of product objects
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: The product ID
 *                   name:
 *                     type: string
 *                     description: The name of the product
 *                   price:
 *                     type: number
 *                     description: The price of the product
 *                   salePrice:
 *                     type: number
 *                     description: The sale price of the product
 *                   type:
 *                     type: string
 *                     description: The type/category of the product
 *                   image:
 *                     type: string
 *                     format: uri
 *                     description: URL to the product image
 *                   rating:
 *                     type: number
 *                     description: The product's average rating
 *                   numReviews:
 *                     type: number
 *                     description: The number of reviews for the product
 *                   reviews:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                           description: The review ID
 *                         name:
 *                           type: string
 *                           description: The name of the reviewer
 *                         star:
 *                           type: number
 *                           description: The star rating given in the review
 *                         comment:
 *                           type: string
 *                           description: The comment left by the reviewer
 *                   comments:
 *                     type: array
 *                     description: Any comments associated with the product
 *                     items:
 *                       type: string
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: The date when the product was created
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                     description: The date when the product was last updated
 */
ProductRouter.get("/", getAllProduct);

/**
 * @swagger
 * /products/pagination/{page}:
 *   get:
 *     tags:
 *       - Products
 *     summary: Get a paginated list of products
 *     description: Retrieve a list of products based on the specified page number.
 *     parameters:
 *       - in: path
 *         name: page
 *         required: true
 *         description: The page number to retrieve
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: A JSON object containing a paginated list of product objects
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 products:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         description: The product ID
 *                       name:
 *                         type: string
 *                         description: The name of the product
 *                       price:
 *                         type: number
 *                         description: The price of the product
 *                       salePrice:
 *                         type: number
 *                         description: The sale price of the product
 *                       type:
 *                         type: string
 *                         description: The type/category of the product
 *                       image:
 *                         type: string
 *                         format: uri
 *                         description: URL to the product image
 *                       rating:
 *                         type: number
 *                         description: The product's average rating
 *                       numReviews:
 *                         type: number
 *                         description: The number of reviews for the product
 *                       reviews:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             _id:
 *                               type: string
 *                               description: The review ID
 *                             name:
 *                               type: string
 *                               description: The name of the reviewer
 *                             star:
 *                               type: number
 *                               description: The star rating given in the review
 *                             comment:
 *                               type: string
 *                               description: The comment left by the reviewer
 *                       comments:
 *                         type: array
 *                         description: Any comments associated with the product
 *                         items:
 *                           type: string
 *                 current:
 *                   type: integer
 *                   description: The current page number
 *                 pages:
 *                   type: integer
 *                   description: The total number of pages available
 */
ProductRouter.get("/pagination/:page", paginationProduct);

/**
 * @swagger
 * /products/detail/{id}:
 *   get:
 *     tags:
 *       - Products
 *     summary: Get details of a specific product
 *     description: Retrieve detailed information about a product by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the product to retrieve
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A JSON object containing product details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   description: The product ID
 *                 name:
 *                   type: string
 *                   description: The name of the product
 *                 price:
 *                   type: number
 *                   description: The price of the product
 *                 salePrice:
 *                   type: number
 *                   description: The sale price of the product
 *                 type:
 *                   type: string
 *                   description: The type/category of the product
 *                 image:
 *                   type: string
 *                   format: uri
 *                   description: URL to the product image
 *                 rating:
 *                   type: number
 *                   description: The product's average rating
 *                 numReviews:
 *                   type: number
 *                   description: The number of reviews for the product
 *                 reviews:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         description: The review ID
 *                       name:
 *                         type: string
 *                         description: The name of the reviewer
 *                       star:
 *                         type: number
 *                         description: The star rating given in the review
 *                       comment:
 *                         type: string
 *                         description: The comment left by the reviewer
 *                 comments:
 *                   type: array
 *                   description: Any comments associated with the product
 *                   items:
 *                     type: string
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *                   description: The date when the product was created
 *                 updatedAt:
 *                   type: string
 *                   format: date-time
 *                   description: The date when the product was last updated
 *       404:
 *         description: Product not found
 */
ProductRouter.get("/detail/:id", findProductById);

/**
 * @swagger
 * /products/types:
 *   get:
 *     tags:
 *       - Products
 *     summary: Get all unique product types
 *     description: Retrieve a list of all distinct product types from the product catalog.
 *     responses:
 *       200:
 *         description: A list of unique product types
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *                 description: The product type
 */
ProductRouter.get("/types", getAllProductTypes);

/**
 * @swagger
 * /products/{type}:
 *   get:
 *     tags:
 *       - Products
 *     summary: Filter products by type
 *     description: Retrieve a list of products filtered by the specified type.
 *     parameters:
 *       - in: path
 *         name: type
 *         required: true
 *         description: The type of product to filter
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A JSON array of filtered product objects
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: The product ID
 *                   name:
 *                     type: string
 *                     description: The product name
 *                   price:
 *                     type: number
 *                     description: The price of the product
 *                   salePrice:
 *                     type: number
 *                     description: The sale price of the product
 *                   type:
 *                     type: string
 *                     description: The type/category of the product
 *                   image:
 *                     type: string
 *                     format: uri
 *                     description: URL to the product image
 *                   rating:
 *                     type: number
 *                     description: The product's average rating
 *                   numReviews:
 *                     type: number
 *                     description: The number of reviews for the product
 *                   reviews:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                           description: The review ID
 *                         name:
 *                           type: string
 *                           description: The name of the reviewer
 *                         star:
 *                           type: number
 *                           description: The star rating given in the review
 *                         comment:
 *                           type: string
 *                           description: The comment left by the reviewer
 *                   comments:
 *                     type: array
 *                     description: Any comments associated with the product
 *                     items:
 *                       type: string
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: The date when the product was created
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                     description: The date when the product was last updated
 */
ProductRouter.get("/:type", filterProductByType);

/**
 * @swagger
 * /products/search/product:
 *   get:
 *     tags:
 *       - Products
 *     summary: Search for products
 *     description: Search for products based on the provided query parameters.
 *     parameters:
 *       - in: query
 *         name: name
 *         required: true
 *         description: The search query string to filter products by name.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A JSON array of product objects matching the search criteria
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: The product ID
 *                   name:
 *                     type: string
 *                     description: The product name
 *                   price:
 *                     type: number
 *                     description: The price of the product
 *                   salePrice:
 *                     type: number
 *                     description: The sale price of the product
 *                   type:
 *                     type: string
 *                     description: The type/category of the product
 *                   image:
 *                     type: string
 *                     format: uri
 *                     description: URL to the product image
 *                   rating:
 *                     type: number
 *                     description: The product's average rating
 *                   numReviews:
 *                     type: number
 *                     description: The number of reviews for the product
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: The date when the product was created
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                     description: The date when the product was last updated
 */
ProductRouter.get("/search/product", SearchProduct);

/**
 * @swagger
 * /products/filter/random:
 *   post:
 *     tags:
 *       - Products
 *     summary: Retrieve a random list of products
 *     description: Get a list of products filtered by specified fields.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: The name of the product to filter
 *               price:
 *                 type: number
 *                 description: The price of the product
 *               salePrice:
 *                 type: number
 *                 description: The sale price of the product
 *               type:
 *                 type: string
 *                 description: The type/category of the product
 *               image:
 *                 type: string
 *                 description: URL to the product image
 *               amount:
 *                 type: number
 *                 description: The available quantity of the product
 *               rating:
 *                 type: number
 *                 description: The rating of the product
 *               numReviews:
 *                 type: number
 *                 description: The number of reviews for the product
 *               os:
 *                 type: string
 *                 description: Operating system of the product (if applicable)
 *               ram:
 *                 type: string
 *                 description: RAM of the product (if applicable)
 *               battery:
 *                 type: string
 *                 description: Battery specifications of the product (if applicable)
 *               rom:
 *                 type: string
 *                 description: ROM specifications of the product (if applicable)
 *               camera:
 *                 type: string
 *                 description: Camera specifications of the product (if applicable)
 *               special:
 *                 type: string
 *                 description: Special features of the product (if applicable)
 *               design:
 *                 type: string
 *                 description: Design details of the product (if applicable)
 *               screen:
 *                 type: string
 *                 description: Screen specifications of the product (if applicable)
 *     responses:
 *       200:
 *         description: A JSON array of randomly filtered product objects
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: The product ID
 *                   name:
 *                     type: string
 *                     description: The product name
 *                   price:
 *                     type: number
 *                     description: The price of the product
 *                   salePrice:
 *                     type: number
 *                     description: The sale price of the product
 *                   type:
 *                     type: string
 *                     description: The type/category of the product
 *                   image:
 *                     type: string
 *                     format: uri
 *                     description: URL to the product image
 *                   rating:
 *                     type: number
 *                     description: The product's average rating
 *                   numReviews:
 *                     type: number
 *                     description: The number of reviews for the product
 *                   reviews:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                           description: The review ID
 *                         name:
 *                           type: string
 *                           description: The name of the reviewer
 *                         star:
 *                           type: number
 *                           description: The star rating given in the review
 *                         comment:
 *                           type: string
 *                           description: The comment left by the reviewer
 *                   comments:
 *                     type: array
 *                     description: Any comments associated with the product
 *                     items:
 *                       type: string
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: The date when the product was created
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                     description: The date when the product was last updated
 */
ProductRouter.post("/filter/random", filterProductByRandomField);


/**
 * @swagger
 * components:
 *   schemas:
 *     Review:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: The name of the user submitting the rating
 *         comment:
 *           type: string
 *           description: Optional comment about the product
 *         star:
 *           type: number
 *           description: The rating value (1 to 5)
 *           minimum: 1
 *           maximum: 5
 *       required:
 *         - name
 *         - star
 * 
 *     Product:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: The product ID
 *         name:
 *           type: string
 *           description: The product name
 *         price:
 *           type: number
 *           description: The price of the product
 *         salePrice:
 *           type: number
 *           description: The sale price of the product
 *         type:
 *           type: string
 *           description: The type/category of the product
 *         image:
 *           type: string
 *           format: uri
 *           description: URL to the product image
 *         rating:
 *           type: number
 *           description: The product's average rating
 *         numReviews:
 *           type: number
 *           description: The number of reviews for the product
 *         reviews:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Review'
 *         comments:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               _id:
 *                 type: string
 *                 description: The comment ID
 *               replies:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       description: The reply ID
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The date when the product was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: The date when the product was last updated
 */

/**
 * @swagger
 * /products/rate/{id}:
 *   post:
 *     tags:
 *       - Products
 *     summary: Rate a product
 *     description: Submit a rating for a specific product by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the product to rate
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Review'
 *     responses:
 *       200:
 *         description: Rating submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'  # Reference to your Product schema
 */
ProductRouter.post("/rate/:id", RateProduct);

/**
 * @swagger
 * /products/comment/{id}:
 *   post:
 *     tags:
 *       - Products
 *     summary: Comment on a product
 *     description: Add a comment to a specific product by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the product to comment on
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: The name of the user making the comment
 *               comment:
 *                 type: string
 *                 description: The comment text
 *     responses:
 *       200:
 *         description: Comment added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Comment added successfully."
 *                 product:
 *                   $ref: '#/components/schemas/Product'  # Reference to your Product schema if defined in components
 */
ProductRouter.post("/comment/:id", CommentProduct);

/**
 * @swagger
 * /products/pin/comment/{id}:
 *   post:
 *     tags:
 *       - Products
 *     summary: Pin a comment on a product
 *     description: Pin a specific comment on a product by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the product for the comment to be pinned
 *         schema:
 *           type: string
 *       - in: body
 *         name: body
 *         required: true
 *         description: The comment ID to pin
 *         schema:
 *           type: object
 *           properties:
 *             idComment:
 *               type: string
 *               description: The ID of the comment to pin
 *     responses:
 *       200:
 *         description: Comment pinned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Comment pinned successfully."
 *                 product:
 *                   $ref: '#/components/schemas/Product'  # Reference to your Product schema if defined in components
 *       404:
 *         description: Product or comment not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Product not found."
 */
ProductRouter.post("/pin/comment/:id", PinCommentProduct);

/**
 * @swagger
 * /products/rep/comment/{id}:
 *   post:
 *     tags:
 *       - Products
 *     summary: Reply to a comment on a product
 *     description: Reply to a specific comment on a product by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the product for the comment to be replied to
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               content:
 *                 type: string
 *                 description: The reply content
 *                 example: "This product is amazing!"
 *               isAdmin:
 *                 type: boolean
 *                 description: Indicates if the reply is made by an admin
 *                 example: false
 *               nameUser:
 *                 type: string
 *                 description: The name or email of the user making the reply
 *                 example: "user@example.com"
 *               byUser:
 *                 type: string
 *                 description: The ID of the user making the reply
 *                 example: "6706c9a1f16c8cb32c2892ca"
 *               idComment:
 *                 type: string
 *                 description: The ID of the comment being replied to
 *                 example: "6706048e9da43ef8d331764b"
 *     responses:
 *       200:
 *         description: Reply added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Reply added successfully."
 *                 product:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6702a2f3071bfb8491b5ce4c"
 *                     name:
 *                       type: string
 *                       example: "iPhone 12 Pro Max 128GB"
 *                     price:
 *                       type: number
 *                       example: 31990000
 *                     salePrice:
 *                       type: number
 *                       example: 30000000
 *                     type:
 *                       type: string
 *                       example: "iphone"
 *                     image:
 *                       type: string
 *                       example: "https://cdn.tgdd.vn/Products/Images/42/213033/iphone-12-pro-max-xanh-duong-new-600x600-600x600.jpg"
 *                     rating:
 *                       type: integer
 *                       example: 5
 *                     numReviews:
 *                       type: integer
 *                       example: 1
 *                     reviews:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: "6702a2f3071bfb8491b5ce4d"
 *                           name:
 *                             type: string
 *                             example: "Quản lý"
 *                           star:
 *                             type: integer
 *                             example: 5
 *                           comment:
 *                             type: string
 *                             example: "ngon"
 *                           createdAt:
 *                             type: string
 *                             format: date-time
 *                             example: "2024-10-09T04:20:30.474Z"
 *                           updatedAt:
 *                             type: string
 *                             format: date-time
 *                             example: "2024-10-09T04:20:30.474Z"
 *                     comments:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: "6706c7090e5faf14b7ad3453"
 *                           replies:
 *                             type: array
 *                             items:
 *                               type: object
 *                               properties:
 *                                 content:
 *                                   type: string
 *                                   example: "This product is amazing!"
 *                                 isAdmin:
 *                                   type: boolean
 *                                   example: false
 *                                 nameUser:
 *                                   type: string
 *                                   example: "user@example.com"
 *                                 byUser:
 *                                   type: string
 *                                   example: "6706c9a1f16c8cb32c2892ca"
 *                                 _id:
 *                                   type: string
 *                                   example: "6706ca0af16c8cb32c289300"
 *                     __v:
 *                       type: integer
 *                       example: 10
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2024-10-06T14:47:15.824Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2024-10-09T18:23:06.536Z"
 */
ProductRouter.post("/rep/comment/:id", RepCommentProduct);

/**
 * @swagger
 * /products/create:
 *   post:
 *     tags:
 *       - Products
 *     summary: Create a new product
 *     description: Add a new product with the specified details.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: The name of the product
 *               price:
 *                 type: number
 *                 description: The price of the product
 *               salePrice:
 *                 type: number
 *                 description: The sale price of the product (optional)
 *               amount:
 *                 type: number
 *                 description: The amount of product available
 *               type:
 *                 type: string
 *                 description: The type of product (default is 'iphone')
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: The product image file
 *               os:
 *                 type: string
 *                 description: The operating system of the product
 *               ram:
 *                 type: string
 *                 description: The RAM size of the product
 *               battery:
 *                 type: string
 *                 description: The battery capacity of the product
 *               rom:
 *                 type: string
 *                 description: The ROM size of the product
 *               camera:
 *                 type: string
 *                 description: The camera specifications of the product
 *               special:
 *                 type: string
 *                 description: Any special features of the product
 *               design:
 *                 type: string
 *                 description: The design details of the product
 *               screen:
 *                 type: string
 *                 description: The screen specifications of the product
 *               description:
 *                 type: string
 *                 description: A brief description of the product
 *     responses:
 *       201:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "New Product Created"
 *                 data:
 *                   $ref: '#/components/schemas/Product'  # Assuming you have defined the Product schema
 */
ProductRouter.post("/create", upload.single("image"), AddProduct);

/**
 * @swagger
 * /products/blog/{id}:
 *   post:
 *     tags:
 *       - Products
 *     summary: Add a blog entry related to a product
 *     description: Add a blog entry for a specific product by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the product to which the blog entry is related
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 description: The title of the blog entry
 *               content:
 *                 type: string
 *                 description: The content of the blog entry
 *     responses:
 *       200:
 *         description: Blog entry added successfully
 *       404:
 *         description: Product not found
 */
ProductRouter.post("/blog/:id", BlogProduct);

/**
 * @swagger
 * /products/update:
 *   put:
 *     tags:
 *       - Products
 *     summary: Update an existing product
 *     description: Modify an existing product with the provided details. Only the _id field is required; all other fields can be omitted to keep their current values.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               _id:
 *                 type: string
 *                 description: The ID of the product to update (required)
 *               name:
 *                 type: string
 *                 description: The name of the product (optional)
 *               price:
 *                 type: number
 *                 description: The price of the product (optional)
 *               salePrice:
 *                 type: number
 *                 description: The sale price of the product (optional)
 *               amount:
 *                 type: number
 *                 description: The amount of product available (optional)
 *               type:
 *                 type: string
 *                 description: The type of product (optional)
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: The product image file (optional)
 *               os:
 *                 type: string
 *                 description: The operating system of the product (optional)
 *               ram:
 *                 type: string
 *                 description: The RAM size of the product (optional)
 *               battery:
 *                 type: string
 *                 description: The battery capacity of the product (optional)
 *               rom:
 *                 type: string
 *                 description: The ROM size of the product (optional)
 *               camera:
 *                 type: string
 *                 description: The camera specifications of the product (optional)
 *               special:
 *                 type: string
 *                 description: Any special features of the product (optional)
 *               design:
 *                 type: string
 *                 description: The design details of the product (optional)
 *               screen:
 *                 type: string
 *                 description: The screen specifications of the product (optional)
 *     responses:
 *       200:
 *         description: Product updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Update success"
 *                 data:
 *                   $ref: '#/components/schemas/Product'  # Assuming you have defined the Product schema
 *       400:
 *         description: Invalid input
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Update failed"
 *       404:
 *         description: Product not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Product not found"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Server error"
 */
ProductRouter.put("/update", upload.single("image"), UpdateProduct);


/**
 * @swagger
 * /products/delete/{id}:
 *   delete:
 *     tags:
 *       - Products
 *     summary: Delete a product
 *     description: Remove a product by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the product to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 */
ProductRouter.delete("/delete/:id", upload.single("image"), DeleteProduct);

export default ProductRouter