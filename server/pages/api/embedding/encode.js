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

  if (req.method === 'POST') {
    try {
      const { text } = req.body;

      if (!text || typeof text !== 'string') {
        return res.status(400).json({ 
          message: '텍스트(text)가 필요합니다.' 
        });
      }

      // 텍스트를 벡터로 변환
      const embedding = await getEmbedding(text);

      res.status(200).json({
        embedding,
        dimension: embedding.length,
        text,
      });
    } catch (error) {
      console.error('Embedding encoding error:', error);
      res.status(500).json({ 
        message: '임베딩 생성 중 오류가 발생했습니다.',
        error: error.message 
      });
    }
  } else if (req.method === 'GET') {
    try {
      const { text } = req.query;

      if (!text) {
        return res.status(400).json({ 
          message: '텍스트(text) 쿼리 파라미터가 필요합니다.' 
        });
      }

      // 텍스트를 벡터로 변환
      const embedding = await getEmbedding(text);

      res.status(200).json({
        embedding,
        dimension: embedding.length,
        text,
      });
    } catch (error) {
      console.error('Embedding encoding error:', error);
      res.status(500).json({ 
        message: '임베딩 생성 중 오류가 발생했습니다.',
        error: error.message 
      });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}

