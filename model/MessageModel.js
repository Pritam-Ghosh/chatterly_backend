const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "chatterlyUser",
        required: true
    },
    receiver: {
                type: mongoose.Schema.Types.ObjectId,
        ref: "chatterlyUser",
        required: true
    },
    message: {
        type: String,
        required: true,
        trim: true
    }
},{
    timestamps: true
})

const MessageModel = mongoose.model("chatterlyMessage", messageSchema)

module.exports = { MessageModel };