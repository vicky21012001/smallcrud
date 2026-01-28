const mongoose = require('mongoose')

const crudSchema = new mongoose.Schema({
    name:{
        type:String
    },
    age:{
        type:String
    },
    address:{
        type:String
    }
},{timestamps:true})

module.exports = mongoose.model('crud',crudSchema)