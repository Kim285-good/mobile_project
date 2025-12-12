import axios from 'axios';
import { API_BASE_URL } from './getApiUrl';

// Axios 인스턴스 생성
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// 요청 인터셉터
api.interceptors.request.use(
  (config) => {
    // 필요시 토큰 추가
    // const token = getToken();
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      // 서버 응답이 있는 경우
      console.error('API Error:', error.response.data);
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // 요청은 보냈지만 응답이 없는 경우
      console.error('Network Error:', error.request);
      return Promise.reject({ message: '네트워크 오류가 발생했습니다.' });
    } else {
      // 요청 설정 중 오류
      console.error('Error:', error.message);
      return Promise.reject({ message: error.message });
    }
  }
);

// 채용공고 API 함수들
export const jobAPI = {
  // 모든 채용공고 가져오기
  getAllJobs: (params = {}) => {
    return api.get('/jobs', { params });
  },

  // 인기 채용공고 가져오기
  getPopularJobs: () => {
    return api.get('/jobs/popular');
  },

  // 특정 채용공고 가져오기
  getJobById: (id) => {
    return api.get(`/jobs/${id}`);
  },

  // 채용공고 생성
  createJob: (jobData) => {
    return api.post('/jobs', jobData);
  },

  // 채용공고 업데이트
  updateJob: (id, jobData) => {
    return api.put(`/jobs/${id}`, jobData);
  },

  // 채용공고 삭제
  deleteJob: (id) => {
    return api.delete(`/jobs/${id}`);
  },

  // 채용공고 저장/저장 해제
  toggleSaveJob: (id, isSaved) => {
    return api.patch(`/jobs/${id}/save`, { isSaved });
  },

  // 벡터 검색 (회사명 또는 생산품목)
  vectorSearch: (query, options = {}) => {
    const { field, threshold = 0.5, limit = 10, page = 1 } = options;
    return api.post('/jobs/vector-search', {
      query,
      field, // 'company', 'product', 또는 undefined (둘 다)
      threshold,
      limit,
      page,
    });
  },

  // 벡터 검색 (GET 방식)
  vectorSearchGet: (query, options = {}) => {
    const { field, threshold = 0.5, limit = 10, page = 1 } = options;
    return api.get('/jobs/vector-search', {
      params: {
        query,
        field,
        threshold,
        limit,
        page,
      },
    });
  },
};

// 임베딩 API 함수들
export const embeddingAPI = {
  // 텍스트를 벡터로 변환
  encode: (text) => {
    return api.post('/embedding/encode', { text });
  },

  // 텍스트를 벡터로 변환 (GET 방식)
  encodeGet: (text) => {
    return api.get('/embedding/encode', { params: { text } });
  },
};

// 헬스 체크
export const healthCheck = () => {
  return api.get('/health');
};

export default api;

