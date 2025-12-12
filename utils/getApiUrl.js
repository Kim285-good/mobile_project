import { Platform } from 'react-native';

/**
 * React Native에서 사용할 API URL을 반환합니다
 * 실제 디바이스에서는 localhost가 작동하지 않으므로 실제 IP 주소를 사용해야 합니다
 */
export const getApiUrl = () => {
  // 환경 변수가 설정되어 있으면 사용
  if (process.env.API_BASE_URL) {
    return process.env.API_BASE_URL;
  }

  // 개발 환경
  if (__DEV__) {
    // 웹 플랫폼: localhost 사용
    if (Platform.OS === 'web') {
      return 'http://localhost:3000/api';
    }
    
    // iOS 시뮬레이터: localhost 사용 가능
    if (Platform.OS === 'ios') {
      return 'http://localhost:3000/api';
    }
    
    // Android 에뮬레이터: 10.0.2.2 사용
    if (Platform.OS === 'android') {
      return 'http://10.0.2.2:3000/api';
    }
    
    // 실제 디바이스: 실제 컴퓨터 IP 주소 필요
    // 현재 컴퓨터 IP: 192.168.0.61
    // 실제 디바이스에서 테스트할 때는 이 IP를 사용하세요
    return 'http://192.168.0.61:3000/api';
  }

  // 프로덕션 환경
  return 'https://your-api-domain.com/api';
};

// IP 주소를 쉽게 변경할 수 있도록 export
export const API_BASE_URL = getApiUrl();

