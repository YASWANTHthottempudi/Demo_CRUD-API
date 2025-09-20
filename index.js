const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Product = require('./model/productmodel');

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Hello World from express');
});

app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.status(200).json(product);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/products', async (req, res) => {
   try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
   }
   catch (error) {
    res.status(500).json({ message: error.message });
   }
});

app.put('/api/products/:id', async (req, res) => {

    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body);
        if(!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        const updatedProduct = await Product.findById(req.params.id);
        res.status(200).json(product);
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
})

app.delete('/api/products/:id', async (req, res) => {   

    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({message: 'Product deleted successfully'});
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
})

mongoose.connect("mongodb+srv://yaswanththottempudi_db_user:YTputCJapQIap92s@test-api.fucjefo.mongodb.net/Test-API?retryWrites=true&w=majority&appName=TEST-API")
.then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.log(err);
});