const express = require('express');
const router = express.Router();
const Dish = require('../models/Dish');

// SSE clients store
let sseClients = [];

// GET /api/dishes — fetch all dishes
router.get('/', async (req, res) => {
  try {
    const dishes = await Dish.find();
    res.json({ success: true, data: dishes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/dishes/:dishId/toggle — toggle isPublished
router.patch('/:dishId/toggle', async (req, res) => {
  try {
    const dish = await Dish.findOne({ dishId: req.params.dishId });
    if (!dish) return res.status(404).json({ success: false, message: 'Dish not found' });

    dish.isPublished = !dish.isPublished;
    await dish.save();

    // Broadcast change to all SSE clients
    const event = JSON.stringify({ type: 'DISH_UPDATED', data: dish });
    sseClients.forEach(client => client.res.write(`data: ${event}\n\n`));

    res.json({ success: true, data: dish });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/dishes/events — SSE stream for real-time updates
router.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const clientId = Date.now();
  sseClients.push({ id: clientId, res });

  // Send initial ping
  res.write(`data: ${JSON.stringify({ type: 'CONNECTED', clientId })}\n\n`);

  // Heartbeat every 30s to keep connection alive
  const heartbeat = setInterval(() => {
    res.write(': heartbeat\n\n');
  }, 30000);

  req.on('close', () => {
    clearInterval(heartbeat);
    sseClients = sseClients.filter(c => c.id !== clientId);
  });
});

module.exports = router;
