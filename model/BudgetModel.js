const mongoose = require('mongoose');

const bdgModel = mongoose.Schema({

    budget:{
        type:Number,
        required:true
    }
})

const budget = mongoose.model('Budget',bdgModel);

module.exports = budget;