const express = require('express');
const router = express.Router();

router.post('/', (req, res, next) => {
    res.json({ post: 'Demo post' });
})

module.exports = router;