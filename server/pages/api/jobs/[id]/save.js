import connectDB from '../../../../lib/mongodb';
import Job from '../../../../models/Job';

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

  await connectDB();
  const { id } = req.query;

  if (req.method === 'PATCH') {
    try {
      const { isSaved } = req.body;
      const job = await Job.findOneAndUpdate(
        { job_id: id },
        { isSaved },
        { new: true }
      );
      if (!job) {
        return res.status(404).json({ message: '채용공고를 찾을 수 없습니다.' });
      }
      res.status(200).json({ data: job });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  } else {
    res.setHeader('Allow', ['PATCH']);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}

