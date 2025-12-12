import { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { COLORS, FONT, SIZES, icons } from '../constants';
import { API_BASE_URL } from '../utils/getApiUrl';
import ScreenHeaderBtn from './components/header/ScreenHeaderBtn';
import styles from './search-results.style';

const SearchResults = () => {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { query, type } = params;
    
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (query) {
            performSearch();
        }
    }, [query, type]);

    const performSearch = async () => {
        setIsLoading(true);
        setError(null);
        
        try {
            // 검색 타입 결정 (company 또는 products)
            const searchType = type === 'company' || type === '회사명' ? 'company' : 'products';
            const endpoint = `/api/search/${searchType}`;
            
            // API_BASE_URL은 이미 /api가 포함되어 있으므로 제거
            const baseUrl = API_BASE_URL.replace('/api', '');
            const response = await fetch(`${baseUrl}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    query: query,
                    limit: 50
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || '검색 중 오류가 발생했습니다.');
            }

            setResults(data.results || []);
        } catch (err) {
            setError(err.message || '검색 중 오류가 발생했습니다.');
            console.error('Search error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const renderResultItem = ({ item, index }) => {
        const similarity = item.score || item.similarity || 0;
        const similarityPercent = (similarity * 100).toFixed(1);
        
        // 유사도에 따른 색상 결정
        let badgeColor = COLORS.red; // 기본값 (0.6 미만)
        if (similarity >= 0.8) {
            badgeColor = COLORS.green;
        } else if (similarity >= 0.6) {
            badgeColor = COLORS.yellow;
        }
        
        return (
            <TouchableOpacity 
                style={styles.resultCard}
                onPress={() => {
                    // 상세 페이지로 이동 (필요시)
                    if (item.연번) {
                        router.push({
                            pathname: '/job-details',
                            params: { id: item.연번 }
                        });
                    }
                }}
            >
                <View style={styles.cardHeader}>
                    <View style={styles.companyInfo}>
                        <Text style={styles.companyName} numberOfLines={1}>
                            {item.회사명 || item.employer_name || '회사명 없음'}
                        </Text>
                        <View style={[styles.similarityBadge, { backgroundColor: badgeColor + '20' }]}>
                            <Text style={[styles.similarityText, { color: badgeColor }]}>
                                {similarityPercent}%
                            </Text>
                        </View>
                    </View>
                </View>
                
                {item.생산품목 && (
                    <View style={styles.productContainer}>
                        <Text style={styles.productLabel}>생산품목:</Text>
                        <Text style={styles.productText} numberOfLines={3}>
                            {item.생산품목.length > 100 
                                ? `${item.생산품목.substring(0, 100)}...` 
                                : item.생산품목}
                        </Text>
                    </View>
                )}
                
                <View style={styles.cardFooter}>
                    {item.주소 && (
                        <View style={styles.locationContainer}>
                            <Image 
                                source={icons.location} 
                                style={styles.locationIcon}
                                resizeMode="contain"
                            />
                            <Text style={styles.locationText} numberOfLines={1}>
                                {item.주소}
                            </Text>
                        </View>
                    )}
                    {item.전화번호 && (
                        <Text style={styles.phoneText}>{item.전화번호}</Text>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen
                options={{
                    headerStyle: { backgroundColor: COLORS.lightWhite },
                    headerShadowVisible: false,
                    headerLeft: () => (
                        <ScreenHeaderBtn 
                            iconUrl={icons.left} 
                            dimension="60%"
                            handlePress={() => router.back()}
                        />
                    ),
                    headerTitle: type === 'company' ? '회사명 검색' : '생산품목 검색',
                    headerTitleStyle: {
                        fontFamily: FONT.bold,
                        fontSize: SIZES.large,
                    },
                }}
            />
            
            <View style={styles.searchInfo}>
                <Text style={styles.searchQuery}>검색어: {query}</Text>
                <Text style={styles.searchType}>
                    {type === 'company' ? '회사명' : '생산품목'} 검색
                </Text>
            </View>

            {isLoading ? (
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color={COLORS.tertiary} />
                    <Text style={styles.loaderText}>검색 중...</Text>
                </View>
            ) : error ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>⚠️ {error}</Text>
                    <TouchableOpacity 
                        style={styles.retryButton}
                        onPress={performSearch}
                    >
                        <Text style={styles.retryButtonText}>다시 시도</Text>
                    </TouchableOpacity>
                </View>
            ) : results.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>검색 결과가 없습니다</Text>
                    <Text style={styles.emptySubText}>
                        다른 검색어로 시도해보세요
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={results}
                    renderItem={renderResultItem}
                    keyExtractor={(item, index) => 
                        item.연번?.toString() || item.job_id?.toString() || item._id?.toString() || index.toString()
                    }
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    ListHeaderComponent={
                        <Text style={styles.resultCount}>
                            {results.length}개의 유사한 회사를 찾았습니다
                        </Text>
                    }
                />
            )}
        </SafeAreaView>
    );
};

export default SearchResults;

