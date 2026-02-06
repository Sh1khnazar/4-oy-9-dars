const express = require('express')
const router = express.Router()
const { readData } = require('../utils/fs')

router.get('/', (req, res) => {
	const products = readData('products.json')
	res.render('index', { products })
})

module.exports = router
