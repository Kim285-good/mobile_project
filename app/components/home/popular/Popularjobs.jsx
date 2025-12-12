import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Image } from 'react-native';
import { useRouter } from 'expo-router';
import styles from './popularjobs.style';
import { COLORS, icons } from '../../../../constants';
import PopularJobCard from '../../common/cards/popular/PopularJobCard';
import useFetch from '../../../../hook/useFetch';


const Popularjobs = () => {
    const router = useRouter();
    const isLoading = false;
    const error = false;
    const [selectedJob, setSelectedJob] = useState(null);
    
    const handleCardPress = (item) => {
        router.push(`/job-details/${item.job_id}`);
        setSelectedJob(item.job_id);
    };
    
    const handleShowAll = () => {
        // Show all popular jobs logic
        console.log("Show all popular jobs");
    };
    
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.headerTitle}>인기 채용공고</Text>
                        <View style={styles.titleUnderline} />
                    </View>
                </View>
                <TouchableOpacity 
                    style={styles.headerBtnContainer}
                    onPress={handleShowAll}
                    activeOpacity={0.7}
                >
                    <Text style={styles.headerBtn}>전체보기</Text>
                    <Image 
                        source={icons.chevronRight} 
                        style={styles.chevronIcon}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </View>
            <View style={styles.cardsContainer}>
                {isLoading ? (
                    <View style={styles.loaderContainer}>
                        <ActivityIndicator size='large' color={COLORS.tertiary} />
                        <Text style={styles.loaderText}>채용공고를 불러오는 중...</Text>
                    </View>
                ) : error ? (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>⚠️</Text>
                        <Text style={styles.errorMessage}>문제가 발생했습니다</Text>
                        <Text style={styles.errorSubMessage}>잠시 후 다시 시도해주세요</Text>
                    </View>
                ) : (
                    <FlatList
                        data={[1,2,3,4]}
                        renderItem={({item, index}) => (
                            <PopularJobCard
                                item={item}
                                selectedJob={selectedJob}
                                handleCardPress={handleCardPress}
                                isFirst={index === 0}
                            />
                        )}
                        keyExtractor={(item) => item?.job_id?.toString() || item?.toString()}
                        contentContainerStyle={styles.flatListContent}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        decelerationRate="fast"
                        snapToInterval={266}
                        snapToAlignment="start"
                    />
                )}
            </View>   
        </View>
    );
};


export default Popularjobs;