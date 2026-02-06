const { v4: uuid } = require('uuid')
const { readData, writeData } = require('../utils/fs')

const FILE_NAME = 'products.json'

// getAllProducts
const getAllProducts = (req, res) => {
	const products = readData(FILE_NAME)
	res.json(products)
}

// getOneProduct
const getOneProduct = (req, res) => {
	const products = readData(FILE_NAME)
	const product = products.find(p => p.id === req.params.id)

	if (!product) {
		return res.status(404).json({ message: 'Mahsulot topilmadi!' })
	}
	res.json(product)
}

// createProduct
const createProduct = (req, res) => {
	const products = readData(FILE_NAME)
	const { name, price, category } = req.body

	const newProduct = {
		id: uuid(),
		name,
		price,
		category: category || 'Fast Food',
	}

	products.push(newProduct)
	writeData(FILE_NAME, products)
	res.redirect('/')
}

// deleteProduct
const deleteProduct = (req, res) => {
	let products = readData(FILE_NAME)
	const id = req.params.id

	const filteredProducts = products.filter(p => p.id !== id)

	if (products.length === filteredProducts.length) {
		return res.status(404).json({ message: 'Mahsulot topilmadi' })
	}

	writeData(FILE_NAME, filteredProducts)
	res.json({ message: 'Ochirilishi muvaffaqiyatli' })
}

module.exports = {
	getAllProducts,
	getOneProduct,
	createProduct,
	deleteProduct,
}
