
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const itemsRouter = require('./routes/items');
const { router: statsRouter } = require('./routes/stats');
const cors = require('cors');
const { getCookie, notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:3000' }));
// Basic middleware
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/items', itemsRouter);
app.use('/api/stats', statsRouter);

// Handle 404
app.use(notFound);

// Handle errors
app.use(errorHandler);


app.get('/api/get-cookie', async (req, res) => {
    const cookie = await getCookie();
    if (cookie) {
        res.json({ cookie });
    } else {
        res.status(500).json({ error: 'Failed to fetch cookie' });
    }
});
module.exports = app;



