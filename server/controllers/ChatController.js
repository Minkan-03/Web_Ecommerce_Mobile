import expressAsyncHandler from 'express-async-handler'
import { ConversationModel } from '../models/ConversationModel.js'
import { MessageModel } from '../models/MessageModel.js'

export const getAllConversation = expressAsyncHandler(async (req, res) => {
    const allConversation = await ConversationModel.find().sort({ updatedAt: -1} )
    res.send(allConversation)
})

export const getMessageByConversation = expressAsyncHandler(async (req, res) => {
    try {
        const conversation = await ConversationModel.findOne({
            $or: [
                { idUser: req.query.idUser },
                { _id: req.query.idConversation }
            ]
        });

        if (!conversation) {
            return res.status(200).json({
                messageList: []
            });
        }

        const messages = await MessageModel.find({
            idConversation: conversation._id
        }).sort({ createdAt: 1 });

        return res.status(200).json({
            messageList: messages
        });
    } catch (error) {
        console.error('Error in getMessageByConversation:', error);
        return res.status(500).json({
            message: 'Server error'
        });
    }
});

export const postSaveMessage = expressAsyncHandler(async (req, res) => {

    const messageText = new MessageModel({
        sender: req.body.sender,
        message: req.body.message,
        idConversation: req.body.idConversation,
    })
    const createMessage = await messageText.save()
    res.send(createMessage)
})