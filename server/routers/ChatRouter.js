import express from 'express'
import { getAllConversation, postSaveMessage, getMessageByConversation } from '../controllers/ChatController.js'

const router = express.Router()

/**
 * @swagger
 * tags:
 *   - name: Chat
 *     description: Chat management endpoints
 */

/**
 * @swagger
 * /chat/:
 *   get:
 *     tags:
 *       - Chat
 *     summary: Get all conversations
 *     description: Retrieve a list of all conversations sorted by the last updated time.
 *     responses:
 *       200:
 *         description: A list of all conversations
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
 *                   participants:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example: ["61234abcdef12345", "61234abcdef67890"]
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                     example: "2023-10-10T10:23:56.000Z"
 *       500:
 *         description: Internal server error
 */
router.get('/', getAllConversation);

/**
 * @swagger
 * /chat/message:
 *   get:
 *     tags:
 *       - Chat
 *     summary: Get messages by conversation
 *     description: Retrieve messages from a specific conversation using either user ID or conversation ID.
 *     parameters:
 *       - in: query
 *         name: idUser
 *         schema:
 *           type: string
 *           example: "61234abcdef12345"
 *         description: ID of the user to get messages
 *       - in: query
 *         name: idConversation
 *         schema:
 *           type: string
 *           example: "61234abcdef67890"
 *         description: ID of the conversation to get messages
 *     responses:
 *       200:
 *         description: A list of messages for the conversation
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 messageList:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       sender:
 *                         type: string
 *                         example: "JohnDoe"
 *                       message:
 *                         type: string
 *                         example: "Hello, how are you?"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2023-10-10T10:23:56.000Z"
 *       400:
 *         description: Failed to retrieve messages
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Failed to retrieve messages"
 *       500:
 *         description: Internal server error
 */
router.get('/message', getMessageByConversation);

/**
 * @swagger
 * /chat/save:
 *   post:
 *     tags:
 *       - Chat
 *     summary: Save a new message
 *     description: Save a new message to an existing conversation.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sender:
 *                 type: string
 *                 description: Sender of the message
 *                 example: "JohnDoe"
 *               message:
 *                 type: string
 *                 description: The message content
 *                 example: "Hello, how are you?"
 *               idConversation:
 *                 type: string
 *                 description: The conversation ID
 *                 example: "61234abcdef67890"
 *     responses:
 *       200:
 *         description: Successfully saved the message
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: "61234abcdef12345"
 *                 sender:
 *                   type: string
 *                   example: "JohnDoe"
 *                 message:
 *                   type: string
 *                   example: "Hello, how are you?"
 *                 idConversation:
 *                   type: string
 *                   example: "61234abcdef67890"
 *       500:
 *         description: Internal server error
 */
router.post('/save', postSaveMessage);

export default router;
    