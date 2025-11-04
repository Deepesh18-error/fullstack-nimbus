const router = require('express').Router();
let Item = require('../models/item.model');

// @route   GET api/items
// @desc    Get all items
router.route('/items').get((req, res) => {
  Item.find()
    .then(items => res.json(items))
    .catch(err => res.status(400).json('Error: ' + err));
});

// @route   POST api/items
// @desc    Add a new item
router.route('/items/add').post((req, res) => {
  const newItem = new Item({
    name: req.body.name
  });

  newItem.save()
    .then(() => res.json('Item added!'))
    .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;