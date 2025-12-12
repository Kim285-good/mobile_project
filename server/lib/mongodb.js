import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'MONGODB_URI 환경 변수가 설정되지 않았습니다. 루트 .env 파일에 MONGODB_URI를 설정하세요.'
  );
}

// 예시 값인지 확인하고 연결 시도 전에 경고
if (MONGODB_URI.includes('username:password') || 
    (MONGODB_URI.includes('cluster.mongodb.net') && !MONGODB_URI.match(/@cluster[0-9]/))) {
  console.error('❌ MONGODB_URI가 예시 값으로 설정되어 있습니다!');
  console.error('server/.env 파일에서 실제 MongoDB 연결 문자열로 변경하세요.');
  console.error('');
  console.error('예시:');
  console.error('  MongoDB Atlas: mongodb+srv://실제사용자:실제비밀번호@cluster0.xxxxx.mongodb.net/데이터베이스명');
  console.error('  로컬 MongoDB: mongodb://localhost:27017/데이터베이스명');
  console.error('');
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000, // 5초 타임아웃
      socketTimeoutMS: 45000,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts)
      .then((mongoose) => {
        const dbName = mongoose.connection.db.databaseName;
        const collectionName = process.env.MONGODB_COLLECTION_NAME || 'jobs';
        console.log(`MongoDB Connected - Database: ${dbName}, Collection: ${collectionName}`);
        return mongoose;
      })
      .catch((error) => {
        console.error('❌ MongoDB connection error:', error.message);
        if (error.code === 'ENOTFOUND' || error.message.includes('ENOTFOUND')) {
          console.error('');
          console.error('⚠️  DNS 조회 실패: MongoDB 연결 문자열이 잘못되었거나 예시 값입니다.');
          console.error('server/.env 파일의 MONGODB_URI를 실제 MongoDB 연결 문자열로 변경하세요.');
          console.error('');
        }
        cached.promise = null;
        throw error;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    console.error('MongoDB connection failed:', e.message);
    throw e;
  }

  return cached.conn;
}

export default connectDB;

