const mongoose = require('mongoose');

const expmodel = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    }
})

const expences = mongoose.model('expence',expmodel);

module.exports = expences;