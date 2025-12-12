# Next.js 백엔드 서버

이 디렉토리는 MongoDB를 사용하는 Next.js 백엔드 서버입니다.

## 설치

```bash
npm install
```

## 환경 변수 설정

`server` 디렉토리에 `.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
# MongoDB 연결 설정
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/jobsearch?retryWrites=true&w=majority
```

## 서버 실행

### 개발 모드
```bash
npm run dev
```

서버는 기본적으로 `http://localhost:3000`에서 실행됩니다.

### 프로덕션 빌드
```bash
npm run build
npm start
```

## API 엔드포인트

### 채용공고

- `GET /api/jobs` - 모든 채용공고 가져오기
  - Query params: `page`, `limit`, `search`, `jobType`, `country`
- `GET /api/jobs/popular` - 인기 채용공고 가져오기
- `GET /api/jobs/:id` - 특정 채용공고 가져오기
- `POST /api/jobs` - 채용공고 생성
- `PUT /api/jobs/:id` - 채용공고 업데이트
- `DELETE /api/jobs/:id` - 채용공고 삭제
- `PATCH /api/jobs/:id/save` - 채용공고 저장/저장 해제

### 헬스 체크

- `GET /api/health` - 서버 상태 확인

## 프로젝트 구조

```
server/
├── pages/
│   └── api/
│       ├── health.js
│       └── jobs/
│           ├── index.js
│           ├── popular.js
│           ├── [id].js
│           └── [id]/
│               └── save.js
├── lib/
│   └── mongodb.js
├── models/
│   └── Job.js
├── next.config.js
└── package.json
```

## 데이터 모델

### Job Schema

```javascript
{
  job_id: String (unique, required),
  employer_name: String (required),
  employer_logo: String,
  job_title: String (required),
  job_description: String,
  job_employment_type: String,
  job_country: String,
  job_city: String,
  job_publisher: String,
  job_apply_link: String,
  job_posted_at_datetime_utc: Date,
  isPopular: Boolean (default: false),
  isSaved: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```
