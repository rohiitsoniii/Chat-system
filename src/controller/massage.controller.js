import { Message } from "../models/massage.model.js";

const createMessage = async (req, res) => {
    const {  receiver, content } = req.body;
    if ( !receiver || !content ) {
        return res.status(400).json({ message: "All fields are required" });
    }
    const sender = req.user.id;
    try {
        const message = await Message.create({ sender, receiver, content });
        return res.status(201).json({ message: "Message sent successfully", message });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

const massageForUser = async (req, res) => {
    const { userId } = req.user;
    const { personId } = req.params;
    try {
        const messages = await Message.find({$or: [
            { sender: userId, receiver: personId },
            { sender: personId, receiver: userId     }
        ] });
        return res.status(200).json({ messages });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

const updateSeenStatus = async (req, res) => {
    const { messageId } = req.params;
    try {
        const message = await Message.findById(messageId);
        if (!message) {
            return res.status(404).json({ message: "Message not found" });
        }
        message.isRead = true;
        await message.save();
        return res.status(200).json({ message: "Message seen status updated successfully" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

 const checkNewMessages = async (req, res) => {
    const { userId } = req.user;
    try {
        const messages = await Message.find({ receiver: userId, isRead: false });
        return res.status(200).json({ messages });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

export { createMessage, massageForUser, updateSeenStatus, checkNewMessages };