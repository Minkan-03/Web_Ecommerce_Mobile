import express from "express";
import {
  createPayment,
  returnPayment,
  inpPayment,
} from "../controllers/PaymentController.js";

const PaymentRouter = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Payments
 *     description: Payment management endpoints
 */

/**
 * @swagger
 * /payment/vnpay_ipn:
 *   get:
 *     tags:
 *       - Payments
 *     summary: Handle IPN (Instant Payment Notification) for VNPay
 *     description: This endpoint handles the IPN callback from VNPay after a payment attempt.
 *     parameters:
 *       - in: query
 *         name: vnp_TxnRef
 *         schema:
 *           type: string
 *         required: true
 *         description: Transaction reference from VNPay
 *       - in: query
 *         name: vnp_ResponseCode
 *         schema:
 *           type: string
 *         required: true
 *         description: Response code from VNPay
 *       - in: query
 *         name: vnp_SecureHash
 *         schema:
 *           type: string
 *         required: true
 *         description: Secure hash for validating the request
 *     responses:
 *       200:
 *         description: IPN response processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 RspCode:
 *                   type: string
 *                   example: "00"
 *                 Message:
 *                   type: string
 *                   example: "success"
 *       500:
 *         description: Internal server error
 */
PaymentRouter.get("/vnpay_ipn", inpPayment);

/**
 * @swagger
 * /payment/vnpay_return:
 *   get:
 *     tags:
 *       - Payments
 *     summary: Handle return URL from VNPay
 *     description: This endpoint handles the return URL from VNPay after payment processing.
 *     parameters:
 *       - in: query
 *         name: vnp_TxnRef
 *         schema:
 *           type: string
 *         required: true
 *         description: Transaction reference from VNPay
 *       - in: query
 *         name: vnp_ResponseCode
 *         schema:
 *           type: string
 *         required: true
 *         description: Response code from VNPay
 *       - in: query
 *         name: vnp_SecureHash
 *         schema:
 *           type: string
 *         required: true
 *         description: Secure hash for validating the request
 *     responses:
 *       200:
 *         description: Payment return URL processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 code:
 *                   type: string
 *                   example: "00"
 *       500:
 *         description: Internal server error
 */
PaymentRouter.get("/vnpay_return", returnPayment);

/**
 * @swagger
 * /payment/create:
 *   post:
 *     tags:
 *       - Payments
 *     summary: Create a new payment
 *     description: This endpoint is used to initiate a new payment request.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               orderId:
 *                 type: string
 *                 description: The ID of the order for which payment is being initiated
 *               amount:
 *                 type: number
 *                 description: The amount to be paid
 *               paymentMethod:
 *                 type: string
 *                 description: The payment method being used
 *     responses:
 *       201:
 *         description: Payment created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 orderId:
 *                   type: string
 *                   example: "123456"
 *                 paymentUrl:
 *                   type: string
 *                   example: "https://vnpay.com/payment-url"
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
PaymentRouter.post("/create", createPayment);

export default PaymentRouter;