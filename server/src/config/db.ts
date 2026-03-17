import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer: MongoMemoryServer | null = null;

const connectDB = async (): Promise<void> => {
  try {
    let uri = process.env.MONGO_URI || '';

    if (!uri) {
      mongoServer = await MongoMemoryServer.create({
        instance: { dbName: 'velora' },
      });
      uri = mongoServer.getUri();
      console.log('Using in-memory MongoDB server');
    }

    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error: ${error.message}`);
    } else {
      console.error('Unknown error connecting to MongoDB');
    }
    process.exit(1);
  }
};

export { mongoServer };
export default connectDB;
