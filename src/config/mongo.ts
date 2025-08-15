import mongoose from 'mongoose';
mongoose.set('strictQuery', true);
export async function connectMongo() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Mongo connected');
}
export default mongoose;
