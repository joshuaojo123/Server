const express = require('express');
const app = express();

const port = 4300;
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`server is running on port  http://localhost:${port}`);
})
