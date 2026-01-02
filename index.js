const express = require("express");
const app = express();

const studentRoutes = require("./routes/studentroute");


const PORT = 3000;

app.use("/api", studentRoutes);

app.listen(PORT, () => {
  console.log(`Server running on PORT  ${PORT}`);
});
