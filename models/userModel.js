const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName:{
        type: String,
        required: true,
        trim: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password:{
        type: String,
        required: true,
    },
    age:{
        type: Number,
        required: true,
    },
    phoneNumber:{
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    profilePic:{
        ImageUrl: { type: String, },
        publicId: { type: String, }
    }
}, { timestamps: true });

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;