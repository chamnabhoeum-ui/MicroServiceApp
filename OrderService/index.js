const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const PORT = 3002;
let orders = [];
let orderIdCounter = 1;

const PAYMENT_SERVICE_URL = "http://localhost:3003/paymentprocess";
const NOTIFICATION_SERVICE_URL = "http://localhost:3004/sendnotification";

app.post('/addorder', async (req, res) => {
  console.log("addorder API called");
  const { customerName, item, amount } = req.body;
  const newOrder = { orderId: orderIdCounter++, customerName, item, amount, status: "Pending" };
  orders.push(newOrder);

  try {
    const paymentResponse = await axios.post(PAYMENT_SERVICE_URL, { orderId: newOrder.orderId, amount: newOrder.amount });
    const paymentStatus = paymentResponse.data.status;
    newOrder.status = paymentStatus === "Success" ? "Confirmed" : "Payment Failed";

    const notificationResponse = await axios.post(NOTIFICATION_SERVICE_URL, { orderId: newOrder.orderId, status: paymentStatus });

    res.status(200).json({
      message: "Order processed",
      order: newOrder,
      paymentResult: paymentResponse.data,
      notificationResult: notificationResponse.data
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Error processing order", error: error.message });
  }
});

app.get('/vieworder', (req, res) => {
  console.log("vieworder API called");
  res.status(200).json({ message: "List of all orders", data: orders });
});

app.delete('/cancelorder', (req, res) => {
  console.log("cancelorder API called");
  const { orderId } = req.body;
  const order = orders.find(o => o.orderId === parseInt(orderId));
  if (order) {
    order.status = "Cancelled";
    res.status(200).json({ message: `Order ${orderId} cancelled successfully`, order });
  } else {
    res.status(404).json({ message: `Order ${orderId} not found` });
  }
});

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});