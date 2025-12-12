import connectDB from '../../../lib/mongodb';
import { getEmbedding } from '../../../lib/embedding';

/**
 * 생산품목 벡터 검색 API
 * POST /api/search/products
 */
export default async function handler(req, res) {
  // CORS 헤더 설정
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // OPTIONS 요청 처리 (preflight)
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ 
      success: false, 
      error: 'Method not allowed' 
    });
  }

  try {
    const { query, limit = 20 } = req.body;

    // 검색어 유효성 검사
    if (!query || typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({
        success: false,
        error: '검색어(query)가 필요합니다.'
      });
    }

    const searchQuery = query.trim();
    const searchLimit = Math.min(Math.max(parseInt(limit) || 20, 1), 100); // 1-100 사이로 제한

    // MongoDB 연결
    try {
      await connectDB();
    } catch (error) {
      console.error('Database connection error:', error);
      return res.status(500).json({
        success: false,
        error: '데이터베이스 연결에 실패했습니다.',
        details: error.message
      });
    }

    // 임베딩 생성 (기존 embedding.js 사용)
    let queryVector;

    try {
      queryVector = await getEmbedding(searchQuery);

      if (!Array.isArray(queryVector) || queryVector.length === 0) {
        throw new Error('임베딩 벡터가 올바르지 않습니다.');
      }

      console.log(`임베딩 생성 완료: ${queryVector.length}차원 벡터`);
    } catch (error) {
      console.error('임베딩 생성 오류:', error);
      return res.status(500).json({
        success: false,
        error: '임베딩 생성에 실패했습니다.',
        details: error.message
      });
    }

    // MongoDB 벡터 검색
    const dbName = process.env.MONGODB_DATABASE || 'web';
    const collectionName = process.env.MONGODB_COLLECTION || 'company';
    const vectorIndex = process.env.VECTOR_INDEX_PRODUCTS || 'vector_index_2';

    const mongoose = require('mongoose');
    
    // 연결된 데이터베이스 확인
    const connectedDbName = mongoose.connection.db.databaseName;
    console.log(`연결된 데이터베이스: ${connectedDbName}`);
    console.log(`설정된 데이터베이스: ${dbName}`);
    console.log(`설정된 컬렉션: ${collectionName}`);
    
    // 설정된 데이터베이스가 다르면 해당 데이터베이스로 전환
    let db = mongoose.connection.db;
    if (connectedDbName !== dbName) {
      console.log(`⚠️  데이터베이스 불일치! ${connectedDbName} → ${dbName}로 전환합니다.`);
      db = mongoose.connection.useDb(dbName);
    }
    
    const collection = db.collection(collectionName);

    try {
      // 먼저 컬렉션에 데이터가 있는지 확인
      const totalDocs = await collection.countDocuments({});
      console.log(`컬렉션 총 문서 수: ${totalDocs}`);
      
      // 벡터 필드가 있는 문서 수 확인
      const vectorDocs = await collection.countDocuments({ 
        '생산품목_임베딩': { $exists: true, $ne: [] } 
      });
      console.log(`생산품목_임베딩 필드가 있는 문서 수: ${vectorDocs}`);
      
      // 다른 필드명으로도 확인
      const alternativeFieldDocs = await collection.countDocuments({
        $or: [
          { '생산품목_임': { $exists: true, $ne: [] } },
          { '생산품목': { $exists: true } }
        ]
      });
      console.log(`대체 필드명 확인 (생산품목_임 또는 생산품목): ${alternativeFieldDocs}`);
      
      // 샘플 문서 하나 가져와서 필드명 확인
      const sampleDoc = await collection.findOne({});
      if (sampleDoc) {
        console.log('샘플 문서의 필드명:', Object.keys(sampleDoc).filter(key => key.includes('생산') || key.includes('임베딩')));
      } else {
        console.log('⚠️  컬렉션에 문서가 없습니다. 데이터베이스/컬렉션 이름을 확인하세요.');
      }

      const pipeline = [
        {
          '$vectorSearch': {
            'index': vectorIndex,
            'path': '생산품목_임베딩',
            'queryVector': queryVector,
            'numCandidates': Math.max(searchLimit * 5, 100),
            'limit': searchLimit
          }
        },
        {
          '$project': {
            '_id': 0,
            '연번': 1,
            '회사명': 1,
            '주소': 1,
            '전화번호': 1,
            '생산품목': 1,
            'score': { '$meta': 'vectorSearchScore' }
          }
        }
      ];

      console.log(`벡터 검색 실행: index=${vectorIndex}, path=생산품목_임베딩, limit=${searchLimit}, vectorDimension=${queryVector.length}`);

      const results = await collection.aggregate(pipeline).toArray();

      console.log(`검색 결과: ${results.length}개 발견`);

      return res.status(200).json({
        success: true,
        results: results,
        query: searchQuery,
        count: results.length
      });

    } catch (vectorSearchError) {
      console.error('벡터 검색 오류:', vectorSearchError);
      console.error('디버깅 정보:', {
        dbName,
        collectionName,
        vectorIndex,
        vectorDimension: queryVector.length,
        errorMessage: vectorSearchError.message,
        errorStack: vectorSearchError.stack
      });

      return res.status(500).json({
        success: false,
        error: '벡터 검색에 실패했습니다.',
        details: vectorSearchError.message,
        debug: {
          dbName,
          collectionName,
          vectorIndex,
          vectorDimension: queryVector.length
        }
      });
    }

  } catch (error) {
    console.error('API 오류:', error);
    return res.status(500).json({
      success: false,
      error: '서버 오류가 발생했습니다.',
      details: error.message
    });
  }
}

