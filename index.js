// Node.js 服务 (index.js) - 用于 Vercel
const express = require('express');
const exifr = require('exifr');
const app = express();

// Vercel 会自动处理端口

// 我们的核心 API 接口
app.get('/parse-gps', async (req, res) => {
    const imageUrl = req.query.imageUrl;
    if (!imageUrl) {
        return res.status(400).json({ error: 'Missing imageUrl' });
    }
    console.log(`Processing URL: ${imageUrl}`);
    try {
        const gpsData = await exifr.gps(imageUrl);
        if (gpsData) {
            res.status(200).json(gpsData);
        } else {
            res.status(200).json({ error: 'No GPS data found' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Vercel 要求导出一个 app
module.exports = app;
