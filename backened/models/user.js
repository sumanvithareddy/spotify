import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
    fullName:{
        type:String,
        required:true,
        trim:true
    },

    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },

    password:{
        type:String,
        required:true
    },

    profileImage:{
        type:String,
        default:"https://i.pravatar.cc/200"
    },

    premium:{
        type:Boolean,
        default:false
    },

    playlists:{
        type:Number,
        default:0
    },

    likedSongs:{
        type:Number,
        default:0
    },

    createdAt:{
        type:Date,
        default:Date.now
    }

});

export default mongoose.model("User",userSchema);