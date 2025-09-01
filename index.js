const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');
require('dotenv').config();
const { getAllUsers } = require('./services/user.service');
const { insertUser } = require('./services/user.service');
const { getProducts, getProductById } = require('./services/product.service');
const { getCategories } = require('./services/category.service');

const app = express();

// Configure session middleware
app.use(session({
    secret: 'ayakob',  // secret key for security
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }  // Set to true if using https
}));

// Middleware to parse JSON and urlencoded bodies
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Enable CORS
app.use(cors({ origin: '*' }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static('Public'));

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Importing the routes (handlers)
const categoryRoutes = require('./routes/category.routes');
const manufacturerRoutes = require('./routes/manufacturers.routes');
const orderItemsRoutes = require('./routes/orderItems.routes');
const ordersRoutes = require('./routes/orders.routes');
const productRoutes = require('./routes/product.routes');
const userRoutes = require('./routes/user.routes');
const homepageHandlerRoutes = require('./routes/homepageHandler.routes');

// Register and use route handlers
app.use(categoryRoutes);
app.use(manufacturerRoutes);
app.use(orderItemsRoutes);
app.use(ordersRoutes);
app.use(productRoutes);
app.use(userRoutes);
app.use(homepageHandlerRoutes);

// Additional routes for API endpoints
app.use('/api/user', userRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/orderItems', orderItemsRoutes);
app.use('/api/product', productRoutes);
app.use('/api/manufacturers', manufacturerRoutes);
app.use('/api/category', categoryRoutes);

// Login route
app.get('/login', async (req, res) => {

    res.render('login', { message: { type: '', text: '' } });
});

app.post('/login', async (req, res) => {
    console.log('Login page');

    if (req.body.email === process.env.TEST_MAIL && req.body.password === process.env.TEST_PASS) {
        const users = await getAllUsers();
        const products = await getProducts();
        const categories = await getCategories();

        console.log('products', products);
        console.log('categories', categories);
        res.render('homepage', { products, categories });
    }

    res.render('login', { message: { type: 'danger', text: 'Invalid email or password' } });

});

app.get('/cart', async (req, res) => {
    const productsData = await getProductById(1);

    // Assuming productsData is an object containing product information
    const products = productsData.product;

    console.log('cart page', products);

    // Now products should be an array
    if (Array.isArray(products)) {
        // Rendering the 'products' template with the 'products' data
        res.render('products', { products });
    } else {
        // Handle case where products data is not in the expected format
        res.render('error', { message: 'Products data is not in the expected format' });
    }
});


app.get('/signup', async (req, res) => {
    res.render('signup');
});

app.post('/signup', async (req, res) => {
    const userData = req.body;
    await insertUser(userData);
    const products = await getProducts();
    const categories = await getCategories();

    console.log('products', products);
    console.log('categories', categories);
    res.render('homepage', { products, categories });
});

app.get('/signupsuc', async (req, res) => {
    res.render('signupSuccessfully');
});
app.get('/homepage', async (req, res) => {
    res.render('homepage');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something went wrong!');
});

// Setting up the server to run on the specified port
const port = process.env.PORT || 3004;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
