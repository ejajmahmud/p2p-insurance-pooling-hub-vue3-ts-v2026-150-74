const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'p2p-insurance-pooling-hub-vue3-ts-v2026-150-74',
        category: 'Peer-to-Peer Car Insurance Pooling Risk Hub',
        tech: 'TypeScript / Vue 3 & Pinia Modern Webapp',
        status: 'OPERATIONAL',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`[p2p-insurance-pooling-hub-vue3-ts-v2026-150-74] Service listening on port ${PORT}`);
});
