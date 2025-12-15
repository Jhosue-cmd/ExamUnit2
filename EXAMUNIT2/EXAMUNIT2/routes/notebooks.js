const express = require('express');
const router = express.Router();
const Product = require('../models/Notebook');


// GET /api/notebook/:id
router.get('/:id', async (req, res) => {
    try {
        const notebook = await Product.findOne({ id: parseInt(req.params.id) });
        if (!notebook) {
            return res.status(404).json({ message: 'Notebook not found' });
        }
        res.json(notebook);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

module.exports = router;

