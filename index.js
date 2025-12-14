const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;
const LOG_FILE = 'logs.json';

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

if (!fs.existsSync(LOG_FILE)) {
    fs.writeFileSync(LOG_FILE, '[]');
}

app.post('/api/log', (req, res) => {
    const { action } = req.body;
    
    const logs = JSON.parse(fs.readFileSync(LOG_FILE));
    
    logs.push({
        action,
        timestamp: new Date().toISOString()
    });

    fs.writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2));
    
    res.json({ status: 'logged' });
});

app.get('/api/stats', (req, res) => {
    const logs = JSON.parse(fs.readFileSync(LOG_FILE));

    const stats = logs.reduce((acc, item) => {
        acc[item.action] = (acc[item.action] || 0) + 1;
        return acc;
    }, {});

    res.json(stats);
});

app.listen(PORT, () => console.log(`Analytics server running on port ${PORT}`));