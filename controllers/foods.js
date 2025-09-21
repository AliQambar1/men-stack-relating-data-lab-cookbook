// controllers/foods.js

const express = require('express');
const router = express.Router();

const User = require('../models/user.js');




router.get('/', async (req, res) => {
  try {

  const currentUser = await User.findById(req.session.user._id);

      res.render('foods/index.ejs', {
      foods: currentUser.pantry,  
      user: currentUser           
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


router.get('/new', async (req, res) => {
  const currentUser = await User.findById(req.session.user._id);
  res.render('foods/new.ejs', { user: currentUser });
});



router.post('/', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);

    req.body.available = req.body.available === 'on';

    currentUser.pantry.push(req.body);
    await currentUser.save();

     res.redirect(`/users/${currentUser._id}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});



router.get('/:foodId', async (req, res) => {
  const currentUser = await User.findById(req.session.user._id);
  const food = currentUser.pantry.id(req.params.foodId);
  res.render('foods/show.ejs', { food, user: currentUser });
});


router.delete('/:foodId', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);
    currentUser.pantry.id(req.params.foodId).deleteOne();
    await currentUser.save();

    res.redirect(`/users/${currentUser._id}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


// controllers/applications.js

router.get('/:foodId/edit', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);
    const food = currentUser.pantry.id(req.params.foodId);  

      res.render('foods/edit.ejs', {
      food: food,
      user: currentUser
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});



router.put('/:foodId', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);
    req.body.available = req.body.available === 'on';
    const food = currentUser.pantry.id(req.params.foodId);
    food.set(req.body);
    await currentUser.save();
    res.redirect(`/users/${currentUser._id}/foods/${req.params.foodId}`);

  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


module.exports = router;


