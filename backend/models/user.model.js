const mongoose = require('mongooose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userScema = new mongoose.Schema({
    fullname:{
        firstname:{
            type:String,
            required:true,
            minlength:[3,'first name must be atleast three characters'],
        },
       firstname:{
            type:String,
            minlength:[3,'first name must be atleast three characters'],
        }
    
    },
    email:{
        type:String,
        required: true,
        unique: true,
        minlength: [5,'email length must be 5 char or more'],
    },
    password : {
        type:String,
        required:true,
        select:false,
    },
    socketId: {
        type:String,
    },
})

userSchema.methods.generateAuthToken = function(){
    const token = jwt.sign({_id:this._id},process.env.JWT-SECRET);
    return token;
}

userSchema.methods.comparepassword = async function(password){
    return await bcrypt.compare(password,this.password);
}

userSchema.statics.hashPassword = async function(password){
    return await bcrypt.hash(password,10);
}

const userModel = mongoose.model('user',userSchema);

module.exports = userModel;