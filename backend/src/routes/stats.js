const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

let cachedStats = null;
let lastModified = 0;

//  Declare handler function separately
const onFileChange = () => {
  cachedStats = null;
};

//  Register watch
fs.watchFile(DATA_PATH, onFileChange);

//  Allow cleanup for tests
const cleanupWatch = () => {
  fs.unwatchFile(DATA_PATH, onFileChange);
};

// GET /api/stats
router.get('/', (req, res, next) => {
  fs.promises.stat(DATA_PATH)
    .then(stat => {
      if (cachedStats && stat.mtimeMs === lastModified) {
        return res.json(cachedStats);
      }

      return fs.promises.readFile(DATA_PATH, 'utf-8')
        .then(raw => {
          const items = JSON.parse(raw);
          const stats = {
            total: items.length,
            averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length,
          };
          cachedStats = stats;
          lastModified = stat.mtimeMs;
          res.json(stats);
        });
    })
    .catch(next);
});

module.exports = { router, cleanupWatch };




