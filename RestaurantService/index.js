const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3001;

const restaurants = [
  { id: 1, name: "Pizza Palace", cuisine: "Italian" },
  { id: 2, name: "Sushi World", cuisine: "Japanese" },
  { id: 3, name: "Burger Hub", cuisine: "American" }
];

app.get('/viewallrestaurant', (req, res) => {
  console.log("viewallrestaurant API called");
  res.status(200).json({ message: "List of all restaurants", data: restaurants });
});

app.get('/searchrestaurant', (req, res) => {
  console.log("searchrestaurant API called");
  const { name } = req.query;
  res.status(200).json({
    message: `Search results for restaurant: ${name}`,
    data: restaurants.filter(r => r.name.toLowerCase().includes((name || "").toLowerCase()))
  });
});

app.listen(PORT, () => {
  console.log(`Restaurant Service running on port ${PORT}`);
});