const mongoose = require('mongoose')

const urlSchema = mongoose.Schema({
    shortId : {
        type : String, 
        unique : true,
        required : true
    },
    redirectUrl : {
        type : String,
        required : true
    },
    visitHistory : [{timeStamp : { type : Number}}],
    createdBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "users"
    }
}, { timeStamps : true})


const Url = mongoose.model('url', urlSchema)

module.exports = {
    Url
}