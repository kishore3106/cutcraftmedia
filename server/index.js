const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log('Received contact form submission:', { name, email, message });
    // Here you would typically send an email or save to a database
    res.status(200).json({ success: true, message: 'Message received!' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
