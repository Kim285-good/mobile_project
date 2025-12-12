import { useState, useCallback } from 'react';
import { jobAPI } from '../utils/api';

/**
 * 벡터 검색 커스텀 훅
 * @returns {Object} 검색 상태 및 함수
 */
const useSearch = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * 검색 실행
   * @param {string} query - 검색어
   * @param {string} type - 검색 타입 ('company' | 'products')
   * @param {number} limit - 결과 개수 제한 (기본값: 20)
   */
  const search = useCallback(async (query, type = 'company', limit = 20) => {
    if (!query || !query.trim()) {
      setResults([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const requestBody = {
        query: query.trim(),
        limit: limit || 20
      };

      // API 엔드포인트 결정
      const endpoint = type === 'company' 
        ? '/api/search/company' 
        : '/api/search/products';

      const response = await fetch(`${process.env.API_BASE_URL || 'http://localhost:3000'}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || '검색 중 오류가 발생했습니다.');
      }

      setResults(data.results || []);
    } catch (err) {
      const errorMessage = err instanceof Error 
        ? err.message 
        : '알 수 없는 오류가 발생했습니다.';
      setError(errorMessage);
      setResults([]);
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * 검색 결과 초기화
   */
  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);

  return {
    results,
    loading,
    error,
    search,
    clearResults,
  };
};

export default useSearch;

