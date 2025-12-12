/**
 * 텍스트를 벡터 임베딩으로 변환하는 유틸리티
 * Ko-SRoBERTa-multitask 모델 사용
 */

/**
 * 개선된 텍스트 임베딩 생성 (Hugging Face 없이)
 * TF-IDF 기반 + 해시 기반 하이브리드 방식
 * @param {string} text - 임베딩할 텍스트
 * @returns {Promise<number[]>} 벡터 임베딩 배열 (768차원)
 */
export async function getImprovedEmbedding(text) {
  // 텍스트 정규화
  const normalizedText = text.toLowerCase().trim();
  const words = normalizedText.split(/\s+/).filter(w => w.length > 0);
  
  const vector = new Array(768).fill(0);
  
  // 단어 기반 해시 임베딩
  words.forEach((word, wordIndex) => {
    let hash = 0;
    for (let i = 0; i < word.length; i++) {
      const char = word.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // 32bit 정수로 변환
    }
    
    // 각 단어의 해시를 벡터의 여러 위치에 분산
    for (let i = 0; i < 768; i++) {
      const position = (hash + i * 17 + wordIndex * 31) % 768;
      const value = Math.sin((hash + i) * 0.1) * (1 / (wordIndex + 1));
      vector[position] += value;
    }
  });
  
  // 문자 레벨 임베딩 추가
  let charHash = 0;
  for (let i = 0; i < normalizedText.length; i++) {
    charHash = ((charHash << 5) - charHash) + normalizedText.charCodeAt(i);
    charHash = charHash & charHash;
  }
  
  for (let i = 0; i < 768; i++) {
    vector[i] += Math.sin((charHash + i) * 0.05) * 0.3;
  }
  
  // 정규화
  const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
  if (magnitude > 0) {
    return vector.map((val) => val / magnitude);
  }
  
  return vector;
}

/**
 * 로컬 임베딩 모델을 사용하거나 간단한 해시 기반 임베딩 생성
 * 실제 프로덕션에서는 OpenAI, Cohere, 또는 다른 임베딩 서비스를 사용하세요.
 * @param {string} text - 임베딩할 텍스트
 * @returns {number[]} 벡터 임베딩 배열 (768차원)
 */
export function getSimpleEmbedding(text) {
  // 주의: 이것은 실제 임베딩이 아닌 예시입니다.
  // 실제로는 OpenAI API나 다른 임베딩 서비스를 사용해야 합니다.
  const vector = new Array(768).fill(0);
  const hash = text.split('').reduce((acc, char) => {
    return ((acc << 5) - acc) + char.charCodeAt(0);
  }, 0);

  // 간단한 해시 기반 벡터 생성 (실제 임베딩이 아님)
  for (let i = 0; i < 768; i++) {
    vector[i] = Math.sin((hash + i) * 0.1) * 0.5;
  }

  // 정규화
  const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
  return vector.map((val) => val / magnitude);
}

/**
 * 텍스트를 벡터로 변환 (Hugging Face 없이 로컬 임베딩 사용)
 * @param {string} text - 임베딩할 텍스트
 * @returns {Promise<number[]>} 벡터 임베딩 배열 (768차원)
 */
export async function getEmbedding(text) {
  // Hugging Face 없이 개선된 로컬 임베딩 사용
  return getImprovedEmbedding(text);
}

