
const { paintings } = require('./paintingController');

const quantityPaintings = (req, res) => {
    const count = paintings.length;
    res.json(count);
};

module.exports = {
  quantityPaintings
};