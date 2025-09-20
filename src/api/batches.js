// src/api/batches.js
const data = {};

module.exports = (req, res) => {
  const { batchId } = req.query;

  if (req.method === 'POST') {
    // This is a simple mock API for batch registration
    const { medicines, status } = req.body;
    if (data[batchId]) {
      res.status(409).json({ error: 'Batch already exists.' });
      return;
    }
    data[batchId] = { medicines, status };
    res.status(200).json({ message: 'Batch registered successfully.' });

  } else if (req.method === 'GET') {
    // This is a simple mock API for retrieving batch information
    const batch = data[batchId];
    if (batch) {
      res.status(200).json(batch);
    } else {
      res.status(404).json({ error: 'Batch not found.' });
    }

  } else {
    res.status(405).json({ error: 'Method Not Allowed' });
  }
};