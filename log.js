const axios = require('axios');

const loggingMiddleware = async (req, res, next) => {
    const startTime = Date.now();
    const timestamp = new Date().toISOString();

    
    res.on('finish', async () => {
        const responseTime = Date.now() - startTime; 

        const logData = {
            timestamp: timestamp,
            method: req.method,
            url: req.originalUrl,
            queryParameters: req.query,
            requestBody: req.body,
            responseTime: `${responseTime}ms`
        };

        console.log("Captured Log Data:", logData);

       
        try {
           
            const token = "YOUR_BEARER_TOKEN_HERE"; 
            
            await axios.post('http://4.224.186.213/evaluation-service/log', logData, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            console.log("Log successfully sent to Affordmed Server!");
        } catch (error) {
            console.error("Failed to send log to server:", error.response ? error.response.data : error.message);
        }
    });

    next(); 
};

module.exports = loggingMiddleware;