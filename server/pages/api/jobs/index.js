import connectDB from '../../../lib/mongodb';
import Job from '../../../models/Job';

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

  if (req.method === 'GET') {
    try {
      const { page = 1, limit = 10, search, jobType, country } = req.query;
      const query = {};

      if (search) {
        query.$or = [
          { job_title: { $regex: search, $options: 'i' } },
          { employer_name: { $regex: search, $options: 'i' } },
        ];
      }

      if (jobType) {
        query.job_employment_type = jobType;
      }

      if (country) {
        query.job_country = country;
      }

      const jobs = await Job.find(query)
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });

      const total = await Job.countDocuments(query);

      res.status(200).json({
        data: jobs,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        total,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  } else if (req.method === 'POST') {
    try {
      const job = new Job(req.body);
      const savedJob = await job.save();
      res.status(201).json({ data: savedJob });
    } catch (error) {
      if (error.code === 11000) {
        res.status(400).json({ message: '이미 존재하는 채용공고입니다.' });
      } else {
        res.status(400).json({ message: error.message });
      }
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}

