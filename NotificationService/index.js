const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3004;

app.post('/sendnotification', (req, res) => {
  console.log("sendnotification API called");
  const { orderId, status } = req.body;
  console.log(`Notification: Order ${orderId} payment status is ${status}`);
  res.status(200).json({ message: `Notification sent to user for Order ${orderId}: Payment ${status}` });
});

app.listen(PORT, () => {
  console.log(`Notification Service running on port ${PORT}`);
});