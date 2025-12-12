import connectDB from '../../../lib/mongodb';
import Job from '../../../models/Job';
import { searchByMultipleVectors } from '../../../lib/vectorSearch';
import { getEmbedding } from '../../../lib/embedding';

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

  // MongoDB 연결 시도
  try {
    await connectDB();
  } catch (error) {
    console.error('Database connection error:', error);
    return res.status(500).json({ 
      message: '데이터베이스 연결에 실패했습니다.',
      error: 'MongoDB 연결 문자열을 확인하세요. server/.env 파일에 MONGODB_URI를 설정해야 합니다.'
    });
  }

  if (req.method === 'POST') {
    try {
      const { query, field, threshold = 0.5, limit = 10, page = 1 } = req.body;

      if (!query || typeof query !== 'string') {
        return res.status(400).json({ 
          message: '검색어(query)가 필요합니다.' 
        });
      }

      // 검색어를 벡터로 변환
      const queryVector = await getEmbedding(query);

      // 검색할 필드 결정
      const searchFields = field === 'company' 
        ? ['회사명_임'] 
        : field === 'product' 
        ? ['생산품목_임'] 
        : ['회사명_임', '생산품목_임']; // 기본값: 둘 다 검색

      // 모든 문서 가져오기 (실제로는 인덱스를 사용하여 최적화 가능)
      const allJobs = await Job.find({
        $or: [
          { 회사명_임: { $exists: true, $ne: [] } },
          { 생산품목_임: { $exists: true, $ne: [] } },
        ],
      });

      // 벡터 검색 수행
      const searchResults = searchByMultipleVectors(
        allJobs,
        queryVector,
        searchFields,
        threshold
      );

      // 페이지네이션
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedResults = searchResults.slice(startIndex, endIndex);

      res.status(200).json({
        data: paginatedResults,
        total: searchResults.length,
        totalPages: Math.ceil(searchResults.length / limit),
        currentPage: page,
        query,
        field: field || 'both',
      });
    } catch (error) {
      console.error('Vector search error:', error);
      
      // MongoDB 연결 오류인 경우
      if (error.message && (error.message.includes('ENOTFOUND') || error.message.includes('MongoDB'))) {
        return res.status(500).json({ 
          message: 'MongoDB 연결에 실패했습니다.',
          error: 'server/.env 파일의 MONGODB_URI를 실제 MongoDB Atlas 연결 문자열로 변경하세요.'
        });
      }
      
      res.status(500).json({ 
        message: '벡터 검색 중 오류가 발생했습니다.',
        error: error.message 
      });
    }
  } else if (req.method === 'GET') {
    try {
      const { query, field, threshold = 0.5, limit = 10, page = 1 } = req.query;

      if (!query) {
        return res.status(400).json({ 
          message: '검색어(query)가 필요합니다.' 
        });
      }

      // 검색어를 벡터로 변환
      const queryVector = await getEmbedding(query);

      // 검색할 필드 결정
      const searchFields = field === 'company' 
        ? ['회사명_임'] 
        : field === 'product' 
        ? ['생산품목_임'] 
        : ['회사명_임', '생산품목_임'];

      // 모든 문서 가져오기
      const allJobs = await Job.find({
        $or: [
          { 회사명_임: { $exists: true, $ne: [] } },
          { 생산품목_임: { $exists: true, $ne: [] } },
        ],
      });

      // 벡터 검색 수행
      const searchResults = searchByMultipleVectors(
        allJobs,
        queryVector,
        searchFields,
        parseFloat(threshold)
      );

      // 페이지네이션
      const startIndex = (page - 1) * parseInt(limit);
      const endIndex = startIndex + parseInt(limit);
      const paginatedResults = searchResults.slice(startIndex, endIndex);

      res.status(200).json({
        data: paginatedResults,
        total: searchResults.length,
        totalPages: Math.ceil(searchResults.length / parseInt(limit)),
        currentPage: parseInt(page),
        query,
        field: field || 'both',
      });
    } catch (error) {
      console.error('Vector search error:', error);
      
      // MongoDB 연결 오류인 경우
      if (error.message && (error.message.includes('ENOTFOUND') || error.message.includes('MongoDB'))) {
        return res.status(500).json({ 
          message: 'MongoDB 연결에 실패했습니다.',
          error: 'server/.env 파일의 MONGODB_URI를 실제 MongoDB Atlas 연결 문자열로 변경하세요.'
        });
      }
      
      res.status(500).json({ 
        message: '벡터 검색 중 오류가 발생했습니다.',
        error: error.message 
      });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}

