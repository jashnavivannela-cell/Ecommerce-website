require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");
const seedProducts = require("./src/utils/seedProducts");

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await connectDB();
    await seedProducts();
    app.listen(PORT, () => console.log(`E-commerce website running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  }
}

if (require.main === module) start();
module.exports = start;
