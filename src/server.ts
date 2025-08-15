import 'dotenv/config';
import app from './app';
import { connectMongo } from './config/mongo';
(async () => {
  await connectMongo();
  app.listen(Number(process.env.PORT), () => {
    console.log(`API listening on :${process.env.PORT}`);
  });
})();
