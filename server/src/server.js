import dotenv from 'dotenv';
import connectDB from './config/db.js';
import app from './app.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  if (process.env.NODE_ENV !== 'test') {
    await connectDB();
  }

  const server = app.listen(PORT, () => {
    console.log(
      `[Server] LankaCraft API running on port ${PORT} (${process.env.NODE_ENV || 'development'})`
    );
  });

  process.on('unhandledRejection', (err) => {
    console.error(`[Server Unhandled Rejection]: ${err.message}`);
    server.close(() => process.exit(1));
  });
};

startServer();
