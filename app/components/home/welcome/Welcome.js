import {useState} from "react"
import {
    View, 
    Text,
    TextInput,
    Pressable,
    Image,
    FlatList
} from "react-native"
import {useRouter} from "expo-router"
import styles from './welcome.style'
import {icons, SIZES, COLORS} from "../../../../constants"

const jobTypes = ["Full-time", "Part-time", "Contractor"]
const searchTypes = [
    { label: "회사명", value: "company" },
    { label: "생산품목", value: "product" }
]

const Welcome = ({ searchTerm, setSearchTerm, handleClick, searchType, setSearchType}) => {
    const router = useRouter();
    const [activeJobType, setActiveJobType] = useState("Full-time")

    return(
        <View>
            <View style = {styles.container}>
                <Text style = {styles.userName}>Hello zizi</Text>
                <Text style = {styles.welcomeMessage}>Find Your perfect job</Text>
            </View>
            
            {/* 검색 타입 선택 */}
            <View style = {styles.searchTypeContainer}>
                <FlatList
                    data={searchTypes}
                    renderItem={({ item }) => (
                        <Pressable
                            style = {styles.searchTypeTab(searchType, item.value)}
                            onPress={()=> setSearchType(item.value)}>
                                <Text style={styles.searchTypeTabText(searchType, item.value)}>{item.label}</Text>
                        </Pressable>
                    )}
                    keyExtractor={(item) => item.value}
                    horizontal
                    contentContainerStyle = {{gap: SIZES.small}}
                    showsHorizontalScrollIndicator={false}
                />
            </View>

            <View style = {styles.searchContainer}>
                <View style = {styles.searchWrapper}>
                    <TextInput
                        style = {styles.searchInput}
                        value = {searchTerm}
                        onChangeText = {(text) => setSearchTerm(text)}
                        placeholder={searchType === "company" ? "회사명을 입력하세요" : "생산품목을 입력하세요"}
                        onSubmitEditing={handleClick}
                    />
                </View>
                
                <Pressable style = {styles.searchBtn} onPress={handleClick}>
                    <Image
                    source={icons.search}
                    resizeMode="contain"
                    style={styles.searchBtnImage}
                />
                </Pressable>
            </View>
            <View style = {styles.tabsContainer}>
                <FlatList
                    data={jobTypes}
                    renderItem={({ item }) => (
                        <Pressable
                            style = {styles.tab(activeJobType, item)}
                            onPress={()=>{
                                setActiveJobType(item)
                                router.push(`/search/${item}`)
                            }}>
                                <Text style={styles.tabText(activeJobType, item)}>{item}</Text>
                        </Pressable>
                    )}
                    keyExtractor={(item) => item}
                    horizontal
                    contentContainerStyle = {{gap: SIZES.small}}
                    showsHorizontalScrollIndicator={false}
                />
            </View>
        </View>
        
    )
}

export default Welcome