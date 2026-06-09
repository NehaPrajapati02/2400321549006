const express = require('express');
const loggingMiddleware = require('./log'); 

const app = express();

app.use(express.json());


app.use(loggingMiddleware);


app.get('/', (req, res) => {
    res.status(200).json({ message: "Welcome! Server is running. See /test-route for a demo." });
});


app.get('/test-route', (req, res) => {
    res.status(200).json({ message: "Hello! Local server working perfectly." });
});

app.post('/submit-data', (req, res) => {
    res.status(201).json({ status: "Success", received: req.body });
});


const PORT = 3000;
const registeredRoutes = () => {
    try {
        return app._router && app._router.stack
            ? app._router.stack.filter(r => r.route).map(r => r.route.path)
            : [];
    } catch (e) {
        return [];
    }
};

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Working directory:', process.cwd());
    console.log('Registered routes:', registeredRoutes());
});