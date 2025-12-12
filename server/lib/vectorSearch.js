/**
 * 벡터 유사도 계산 유틸리티
 */

/**
 * 코사인 유사도 계산
 * @param {number[]} vecA - 첫 번째 벡터
 * @param {number[]} vecB - 두 번째 벡터
 * @returns {number} 코사인 유사도 (0 ~ 1)
 */
export function cosineSimilarity(vecA, vecB) {
  if (!vecA || !vecB || vecA.length !== vecB.length) {
    return 0;
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  if (normA === 0 || normB === 0) {
    return 0;
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * 유클리드 거리 계산
 * @param {number[]} vecA - 첫 번째 벡터
 * @param {number[]} vecB - 두 번째 벡터
 * @returns {number} 유클리드 거리
 */
export function euclideanDistance(vecA, vecB) {
  if (!vecA || !vecB || vecA.length !== vecB.length) {
    return Infinity;
  }

  let sum = 0;
  for (let i = 0; i < vecA.length; i++) {
    const diff = vecA[i] - vecB[i];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
}

/**
 * 벡터 정규화
 * @param {number[]} vector - 정규화할 벡터
 * @returns {number[]} 정규화된 벡터
 */
export function normalizeVector(vector) {
  if (!vector || vector.length === 0) {
    return vector;
  }

  const magnitude = Math.sqrt(
    vector.reduce((sum, val) => sum + val * val, 0)
  );

  if (magnitude === 0) {
    return vector;
  }

  return vector.map((val) => val / magnitude);
}

/**
 * 벡터 검색 결과 정렬
 * @param {Array} results - 검색 결과 배열
 * @param {number[]} queryVector - 검색 쿼리 벡터
 * @param {string} field - 검색할 필드 ('회사명_임' 또는 '생산품목_임')
 * @param {number} threshold - 최소 유사도 임계값 (0 ~ 1)
 * @returns {Array} 정렬된 검색 결과
 */
export function searchByVector(results, queryVector, field, threshold = 0.5) {
  const normalizedQuery = normalizeVector(queryVector);

  const scoredResults = results
    .map((item) => {
      const itemVector = item[field];
      if (!itemVector || itemVector.length === 0) {
        return null;
      }

      const similarity = cosineSimilarity(normalizedQuery, itemVector);
      
      return {
        ...item.toObject ? item.toObject() : item,
        similarity,
        _score: similarity,
      };
    })
    .filter((item) => item !== null && item.similarity >= threshold)
    .sort((a, b) => b.similarity - a.similarity);

  return scoredResults;
}

/**
 * 여러 필드에 대한 벡터 검색 (회사명 또는 생산품목)
 * @param {Array} results - 검색 결과 배열
 * @param {number[]} queryVector - 검색 쿼리 벡터
 * @param {string[]} fields - 검색할 필드 배열 (['회사명_임', '생산품목_임'])
 * @param {number} threshold - 최소 유사도 임계값 (0 ~ 1)
 * @returns {Array} 정렬된 검색 결과
 */
export function searchByMultipleVectors(results, queryVector, fields = ['회사명_임', '생산품목_임'], threshold = 0.5) {
  const normalizedQuery = normalizeVector(queryVector);

  const scoredResults = results
    .map((item) => {
      let maxSimilarity = 0;
      let bestField = null;

      fields.forEach((field) => {
        const itemVector = item[field];
        if (itemVector && itemVector.length > 0) {
          const similarity = cosineSimilarity(normalizedQuery, itemVector);
          if (similarity > maxSimilarity) {
            maxSimilarity = similarity;
            bestField = field;
          }
        }
      });

      if (maxSimilarity < threshold) {
        return null;
      }

      return {
        ...item.toObject ? item.toObject() : item,
        similarity: maxSimilarity,
        _score: maxSimilarity,
        _matchedField: bestField,
      };
    })
    .filter((item) => item !== null)
    .sort((a, b) => b.similarity - a.similarity);

  return scoredResults;
}

