import {Text, View} from 'react-native';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, icons, images } from '../constants';
import { Stack, useRouter } from 'expo-router';
import ScreenHeaderBtn from './components/header/ScreenHeaderBtn';
import { Welcome, Nearbyjobs, Popularjobs } from './components/home';
import { jobAPI } from '../utils/api';

export default function Home() {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState("");
    const [searchType, setSearchType] = useState("company"); // "company" or "product"
    
    const handleClick = async () => {
        if (!searchTerm.trim()) {
            return;
        }
        
        try {
            // 검색 타입 매핑: "product" -> "products"
            const apiSearchType = searchType === 'product' ? 'products' : 'company';
            
            // 검색 결과 페이지로 이동하면서 검색어와 타입 전달
            router.push({
                pathname: '/search-results',
                params: {
                    query: searchTerm,
                    type: apiSearchType,
                }
            });
        } catch (error) {
            console.error("Search error:", error);
        }
    }

    return (
        <SafeAreaView style = {{flex:1, backgroundColor: COLORS.lightWhite}}>
            <Stack.Screen
                options={{
                    headerStyle: {backgroundColor: COLORS.lightWhite},
                    headerShadowVisible: false,
                    headerLeft: () => (
                        <ScreenHeaderBtn iconUrl={icons.menu} dimension="60%"/>
                    ),
                    headerRight: () => (
                        <ScreenHeaderBtn iconUrl={images.profile} dimension="100%"/>
                    ),
                    headerTitle: "Header"
                }}
            />
            <ScrollView showsVerticalScrollIndicator={false}>
                <Welcome 
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    handleClick={handleClick}
                    searchType={searchType}
                    setSearchType={setSearchType}
                />
                <Popularjobs />
                <Nearbyjobs />
            </ScrollView>
        </SafeAreaView>
    );
}