import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema(
  {
    job_id: {
      type: String,
      required: true,
      unique: true,
    },
    employer_name: {
      type: String,
      required: true,
    },
    employer_logo: {
      type: String,
    },
    job_title: {
      type: String,
      required: true,
    },
    job_description: {
      type: String,
    },
    job_employment_type: {
      type: String,
    },
    job_country: {
      type: String,
    },
    job_city: {
      type: String,
    },
    job_publisher: {
      type: String,
    },
    job_apply_link: {
      type: String,
    },
    job_posted_at_datetime_utc: {
      type: Date,
    },
    isPopular: {
      type: Boolean,
      default: false,
    },
    isSaved: {
      type: Boolean,
      default: false,
    },
    // 벡터 임베딩 필드
    회사명_임: {
      type: [Number],
      default: [],
    },
    생산품목_임: {
      type: [Number],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// 벡터 검색을 위한 인덱스 (선택사항)
// MongoDB Atlas Vector Search를 사용하는 경우, Atlas 대시보드에서 벡터 인덱스를 생성하세요
// 일반 인덱스는 벡터 검색에 직접적으로 도움이 되지 않지만, 쿼리 성능 향상에 도움이 될 수 있습니다

// 환경 변수에서 컬렉션 이름 가져오기 (기본값: 'jobs')
const COLLECTION_NAME = process.env.MONGODB_COLLECTION_NAME || 'jobs';

// 모델 생성 (컬렉션 이름 지정)
const Job = mongoose.models.Job || mongoose.model('Job', JobSchema, COLLECTION_NAME);

export default Job;

