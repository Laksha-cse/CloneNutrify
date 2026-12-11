const app = require('./app');
const connectDb = require('./Config/db');
require('dotenv').config();

const startserver = async () => {
    await connectDb();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    });
};

startserver();