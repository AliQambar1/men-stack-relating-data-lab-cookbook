const mongoose = require('mongoose');


const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  category:{
    type: String,
    require:  true,
    enum: ['Fruits', 'Vegetables', 'Protein', 'grains', 'dairy']
  },

  available:{
    type: Boolean,
    require:  true,
  }
});


const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  pantry: [foodSchema],
});

const User = mongoose.model('User', userSchema);

module.exports = User;
