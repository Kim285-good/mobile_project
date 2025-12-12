import { useState, useEffect } from 'react';
import { jobAPI } from '../utils/api';

/**
 * MongoDB에서 채용공고 데이터를 가져오는 커스텀 훅
 * @param {string} endpoint - API 엔드포인트 ('popular', 'all', 또는 job_id)
 * @param {object} params - 쿼리 파라미터
 * @returns {object} { data, isLoading, error, refetch }
 */
const useMongoDB = (endpoint = 'all', params = {}) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      let response;
      
      if (endpoint === 'popular') {
        response = await jobAPI.getPopularJobs();
      } else if (endpoint === 'all') {
        response = await jobAPI.getAllJobs(params);
      } else {
        // 특정 채용공고 ID
        response = await jobAPI.getJobById(endpoint);
      }
      
      setData(response.data || response);
      setIsLoading(false);
    } catch (err) {
      setError(err.message || '데이터를 불러오는 중 오류가 발생했습니다.');
      setIsLoading(false);
      console.error('MongoDB fetch error:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [endpoint, JSON.stringify(params)]);

  const refetch = () => {
    fetchData();
  };

  return { data, isLoading, error, refetch };
};

export default useMongoDB;

