const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3003;

app.post('/paymentprocess', (req, res) => {
  console.log("paymentprocess API called");
  const { orderId, amount } = req.body;
  const isSuccess = Math.random() > 0.2;

  if (isSuccess) {
    res.status(200).json({ status: "Success", message: `Payment of $${amount} for Order ${orderId} was successful` });
  } else {
    res.status(200).json({ status: "Failure", message: `Payment of $${amount} for Order ${orderId} failed` });
  }
});

app.listen(PORT, () => {
  console.log(`Payment Service running on port ${PORT}`);
});