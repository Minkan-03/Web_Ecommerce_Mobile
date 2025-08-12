import express from 'express'
import {
  createOrder,
  GetAllOrder,
  DeleteOrder,
  ShippingProduct,
  GetAllOrderPendding,
  GetAllOrderShipping,
  GetAllOrderPaid,
  PaidProduct,
  GetOrderPenddingByUser,
  GetOrderShippingByUser,
  GetOrderPaidByUser,
  GetAllOrderInAMonth,
  GetAllOrderPaypal,
  GetOrderPaypalByUser,
  updateOrder,
  PrintOrderGhn,
  clientCancelOrder,
} from "../controllers/OrderController.js";
import { isAuth, isAdmin } from "../utils/until.js";

const OrderRouter = express.Router();

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order management
 */

/**
 * @swagger
 * /order/:
 *   get:
 *     get: Get all orders
 *     tags: [Orders]
 *     responses:
 *        200:
 *          description: Get all orders
 */
OrderRouter.get("/", GetAllOrder)

/**
 * @swagger
 * /order/orderPaypal:
 *   get:
 *     summary: Retrieve all orders with online payment (e.g., PayPal)
 *     description: Query the database for orders that were paid through online payment methods such as PayPal. This excludes orders paid by other methods (e.g., cash, bank transfer).
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: Successfully retrieved all online payment orders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: The order ID
 *                   customerName:
 *                     type: string
 *                     description: Name of the customer who placed the order
 *                   paymentMethod:
 *                     type: string
 *                     description: Payment method used (e.g., PayPal)
 *                   orderTotal:
 *                     type: number
 *                     format: float
 *                     description: Total amount of the order
 *                   status:
 *                     type: string
 *                     description: Current status of the order
 *       404:
 *         description: No orders found with online payment
 *       500:
 *         description: Internal server error
 */
OrderRouter.get("/orderPaypal", GetAllOrderPaypal);



/**
 * @swagger
 * /order/orderPendding:
 *   get:
 *     summary: Retrieve all pending orders or orders with online payment
 *     description: Fetches orders from the database that are either in a "pending" status or have used an online payment method (e.g., PayPal). Orders are returned in descending order based on the creation date.
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: Successfully retrieved the list of pending or online payment orders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: The order ID
 *                   customerName:
 *                     type: string
 *                     description: Name of the customer who placed the order
 *                   paymentMethod:
 *                     type: string
 *                     description: Payment method used (e.g., payOnline)
 *                   status:
 *                     type: string
 *                     description: The current status of the order (e.g., pending)
 *                   orderTotal:
 *                     type: number
 *                     format: float
 *                     description: Total amount of the order
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: Date when the order was created
 */
OrderRouter.get('/orderPendding', GetAllOrderPendding);


/**
 * @swagger
 * /order/orderShipping:
 *   get:
 *     summary: Retrieve all orders with shipping status
 *     description: Fetches orders from the database that have a shipping status, indicating they are ready for delivery or already shipped.
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: Successfully retrieved the list of orders with shipping status
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: The order ID
 *                   customerName:
 *                     type: string
 *                     description: Name of the customer who placed the order
 *                   status:
 *                     type: string
 *                     description: Current status of the order related to shipping
 *                   shippingStatus:
 *                     type: string
 *                     description: Status of the shipping process (e.g., ready, shipped)
 *                   shippingAddress:
 *                     type: object
 *                     properties:
 *                       street:
 *                         type: string
 *                         description: Street address
 *                       city:
 *                         type: string
 *                         description: City name
 *                       state:
 *                         type: string
 *                         description: State or province
 *                       country:
 *                         type: string
 *                         description: Country name
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: Date when the order was created
 */
OrderRouter.get('/orderShipping', GetAllOrderShipping);


/**
 * @swagger
 * /order/orderPaid:
 *   get:
 *     summary: Retrieve all paid orders
 *     description: Fetches orders from the database that have been fully paid. These orders have completed payment, regardless of the payment method used.
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: Successfully retrieved the list of paid orders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: The order ID
 *                   customerName:
 *                     type: string
 *                     description: Name of the customer who placed the order
 *                   paymentMethod:
 *                     type: string
 *                     description: Payment method used (e.g., credit card, PayPal)
 *                   paymentStatus:
 *                     type: string
 *                     description: The payment status of the order (e.g., paid)
 *                   orderTotal:
 *                     type: number
 *                     format: float
 *                     description: Total amount of the order
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: Date when the order was created
 */
OrderRouter.get('/orderPaid', GetAllOrderPaid);

/**
 * @swagger
 * /order/allOrderInAMonth:
 *   get:
 *     summary: Retrieve all orders within a specific hardcoded date range
 *     description: Fetches orders from the database that were placed within a hardcoded date range (e.g., from August 11, 2021, to August 16, 2021).
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: Successfully retrieved the list of orders within the hardcoded date range
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: The order ID
 *                   customerName:
 *                     type: string
 *                     description: Name of the customer who placed the order
 *                   orderTotal:
 *                     type: number
 *                     format: float
 *                     description: Total amount of the order
 *                   paymentMethod:
 *                     type: string
 *                     description: Payment method used (e.g., credit card, PayPal)
 *                   status:
 *                     type: string
 *                     description: Current status of the order
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: Date when the order was created
 *       404:
 *         description: No orders found within the hardcoded date range
 *       500:
 *         description: Internal server error
 */
OrderRouter.get('/allOrderInAMonth', GetAllOrderInAMonth);

/**
 * @swagger
 * /order/print/{id}:
 *   get:
 *     tags:
 *       - Orders
 *     summary: Print an order
 *     description: Generates a print token for the specified order and retrieves the print URL.
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the order to print.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Successful print operation
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 url:
 *                   type: string
 *                   description: The URL for printing the order.
 *                   example: "https://example.com/print?token=your_generated_token"
 */
OrderRouter.get("/print/:id", PrintOrderGhn);

/**
 * @swagger
 * /order/create:
 *   post:
 *     tags:
 *       - Orders
 *     summary: Create a new order
 *     description: Creates a new order with the specified details. The order must contain at least one item.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               orderItems:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     productId:
 *                       type: string
 *                       description: The ID of the product being ordered.
 *                     quantity:
 *                       type: number
 *                       description: The quantity of the product being ordered.
 *                 description: An array of items in the order (at least one item is required).
 *               to_ward_code:
 *                 type: string
 *                 description: The ward code for delivery.
 *               to_district_id:
 *                 type: string
 *                 description: The district ID for delivery.
 *               shippingAddress:
 *                 type: object
 *                 properties:
 *                   province:
 *                     type: string
 *                     description: The province of the shipping address.
 *                   district:
 *                     type: string
 *                     description: The district of the shipping address.
 *                   ward:
 *                     type: string
 *                     description: The ward of the shipping address.
 *                   more:
 *                     type: string
 *                     description: Any additional details for the shipping address.
 *                   name:
 *                     type: string
 *                     description: The name of the person receiving the order.
 *                   phone:
 *                     type: string
 *                     description: The phone number of the person receiving the order.
 *               paymentMethod:
 *                 type: string
 *                 description: The method of payment (e.g., credit card, PayPal).
 *               paymentResult:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: The ID of the payment transaction.
 *                   status:
 *                     type: string
 *                     description: The status of the payment (e.g., completed, pending).
 *                   update_time:
 *                     type: string
 *                     format: date-time
 *                     description: The time the payment was updated.
 *                   email_address:
 *                     type: string
 *                     description: The payer's email address.
 *                 description: Details of the payment result (optional).
 *               totalPrice:
 *                 type: number
 *                 description: The total price of the order.
 *               status:
 *                 type: string
 *                 description: The status of the order (default is "pending").
 *               name:
 *                 type: string
 *                 description: The name of the customer placing the order.
 *               user:
 *                 type: string
 *                 description: The ID of the user placing the order.
 *     responses:
 *       201:
 *         description: Order created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "New order created"
 *                 order:
 *                   type: object
 *                   description: The created order object.
 *                   properties:
 *                     _id:
 *                       type: string
 *                       description: The ID of the newly created order.
 *                     order_code:
 *                       type: string
 *                       description: The order code (generated).
 *                     to_ward_code:
 *                       type: string
 *                     to_district_id:
 *                       type: string
 *                     cancelOrder:
 *                       type: boolean
 *                     orderItems:
 *                       type: array
 *                       items:
 *                         type: object
 *                     shippingAddress:
 *                       type: object
 *                     paymentMethod:
 *                       type: string
 *                     paymentResult:
 *                       type: object
 *                     totalPrice:
 *                       type: number
 *                     status:
 *                       type: string
 *                     name:
 *                       type: string
 *                     user:
 *                       type: string
 */
OrderRouter.post("/create", createOrder);

/**
 * @swagger
 * /order/update/{id}:
 *   post:
 *     summary: Update an order
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the order to update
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
 *                 description: Name of the person receiving the order
 *               shippingAddress:
 *                 type: object
 *                 properties:
 *                   province:
 *                     type: string
 *                   district:
 *                     type: string
 *                   ward:
 *                     type: string
 *                   detail:
 *                     type: string
 *                   phone:
 *                     type: string
 *               paymentMethod:
 *                 type: string
 *                 description: Payment method (e.g., "payOnline", "cashOnDelivery")
 *               totalPrice:
 *                 type: number
 *                 format: float
 *                 description: Total price of the order
 *               orderItems:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       description: Name of the item
 *                     qty:
 *                       type: integer
 *                       description: Quantity of the item
 *                     salePrice:
 *                       type: number
 *                       format: float
 *                       description: Sale price of the item
 *     responses:
 *       200:
 *         description: Order updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 order_code:
 *                   type: string
 *                   description: Unique order code
 *                 name:
 *                   type: string
 *                 shippingAddress:
 *                   type: object
 *                   properties:
 *                     province:
 *                       type: string
 *                     district:
 *                       type: string
 *                     ward:
 *                       type: string
 *                     detail:
 *                       type: string
 *                     phone:
 *                       type: string
 *                 paymentMethod:
 *                   type: string
 *                 totalPrice:
 *                   type: number
 *                   format: float
 *                 orderItems:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       name:
 *                         type: string
 *                       quantity:
 *                         type: integer
 *                       price:
 *                         type: number
 *                         format: float
 */
OrderRouter.post("/update/:id", updateOrder);

/**
 * @swagger
 * /order/cancel/{id}:
 *   post:
 *     summary: Cancel an order
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the order to cancel
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 order_code:
 *                   type: string
 *                   description: Unique order code
 *                 name:
 *                   type: string
 *                 shippingAddress:
 *                   type: object
 *                   properties:
 *                     province:
 *                       type: string
 *                     district:
 *                       type: string
 *                     ward:
 *                       type: string
 *                     detail:
 *                       type: string
 *                     phone:
 *                       type: string
 *                 paymentMethod:
 *                   type: string
 *                 totalPrice:
 *                   type: number
 *                   format: float
 *                 orderItems:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       name:
 *                         type: string
 *                       quantity:
 *                         type: integer
 *                       price:
 *                         type: number
 *                         format: float
 */
OrderRouter.post("/cancel/:id", clientCancelOrder);

/**
 * @swagger
 * /order/shipping/{id}:
 *   put:
 *     summary: Update shipping status an order
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the order to update status shipping
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 order_code:
 *                   type: string
 *                   description: Unique order code
 *                 name:
 *                   type: string
 *                 shippingAddress:
 *                   type: object
 *                   properties:
 *                     province:
 *                       type: string
 *                     district:
 *                       type: string
 *                     ward:
 *                       type: string
 *                     detail:
 *                       type: string
 *                     phone:
 *                       type: string
 *                 paymentMethod:
 *                   type: string
 *                 totalPrice:
 *                   type: number
 *                   format: float
 *                 orderItems:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       name:
 *                         type: string
 *                       quantity:
 *                         type: integer
 *                       price:
 *                         type: number
 *                         format: float
 */
OrderRouter.put("/shipping/:id", ShippingProduct);

/**
 * @swagger
 * /order/paid/{id}:
 *   put:
 *     summary: Update shipping status an order
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the order to update status shipping
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 order_code:
 *                   type: string
 *                   description: Unique order code
 *                 name:
 *                   type: string
 *                 shippingAddress:
 *                   type: object
 *                   properties:
 *                     province:
 *                       type: string
 *                     district:
 *                       type: string
 *                     ward:
 *                       type: string
 *                     detail:
 *                       type: string
 *                     phone:
 *                       type: string
 *                 paymentMethod:
 *                   type: string
 *                 totalPrice:
 *                   type: number
 *                   format: float
 *                 orderItems:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       name:
 *                         type: string
 *                       quantity:
 *                         type: integer
 *                       price:
 *                         type: number
 *                         format: float
 */
OrderRouter.put("/paid/:id", PaidProduct);

/**
 * @swagger
 * /order/delete/{id}:
 *   delete:
 *     summary: Update shipping status of an order
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the order to update the shipping status
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Delete order successful
 */
OrderRouter.delete('/delete/:id', DeleteOrder)


// --- user
// --- user

/**
 * @swagger
 * /order/{id}:
 *   get:
 *     summary: Get all orders for a user
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the user to fetch orders for
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Orders retrieved successfully
 *       401:
 *         description: No orders found for the user
 *       500:
 *         description: Internal server error
 */
OrderRouter.get("/:id", GetAllOrder);

/**
 * @swagger
 * /order/orderPaypal/{id}:
 *   get:
 *     summary: Get all PayPal orders for a user
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the user to fetch PayPal orders for
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: PayPal orders retrieved successfully
 *       401:
 *         description: No PayPal orders found for the user
 *       500:
 *         description: Internal server error
 */
OrderRouter.get("/orderPaypal/:id", GetOrderPaypalByUser);

/**
 * @swagger
 * /order/orderPendding/{id}:
 *   get:
 *     summary: Get all pending orders for a user
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the user to fetch pending orders for
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Pending orders retrieved successfully
 *       401:
 *         description: No pending orders found for the user
 *       500:
 *         description: Internal server error
 */
OrderRouter.get("/orderPendding/:id", GetOrderPenddingByUser);

/**
 * @swagger
 * /order/orderShipping/{id}:
 *   get:
 *     summary: Get all shipping orders for a user
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the user to fetch shipping orders for
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Shipping orders retrieved successfully
 *       401:
 *         description: No shipping orders found for the user
 *       500:
 *         description: Internal server error
 */
OrderRouter.get("/orderShipping/:id", GetOrderShippingByUser);

/**
 * @swagger
 * /order/orderpaid/{id}:
 *   get:
 *     summary: Get all paid orders for a user
 *     tags: [Orders]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the user to fetch paid orders for
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Paid orders retrieved successfully
 *       401:
 *         description: No paid orders found for the user
 *       500:
 *         description: Internal server error
 */
OrderRouter.get("/orderpaid/:id", GetOrderPaidByUser);

export default OrderRouter