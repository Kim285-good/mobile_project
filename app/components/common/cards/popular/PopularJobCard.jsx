import { View, Text, TouchableOpacity, Image } from "react-native";

import styles from "./popularjobcard.style";
import { checkImageURL } from "../../../../../utils";
import { icons } from "../../../../../constants";

const PopularJobCard = ({ item, selectedJob, handleCardPress, isFirst }) => {
  const isSelected = selectedJob === item?.job_id;
  
  return (
    <TouchableOpacity
      style={styles.container(isSelected, item, isFirst)}
      onPress={() => handleCardPress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.cardHeader}>
        <TouchableOpacity 
          style={styles.logoContainer(isSelected, item)}
          activeOpacity={1}
        >
          <Image
            source={{
              uri: checkImageURL(item?.employer_logo)
                ? item.employer_logo
                : "https://t4.ftcdn.net/jpg/05/05/61/73/360_F_505617309_NN1CW7diNmGXJfMicpY9eXHKV4sqzO5H.jpg",
            }}
            resizeMode='contain'
            style={styles.logoImage}
          />
        </TouchableOpacity>
        <View style={styles.badgeContainer}>
          <View style={styles.badge(isSelected)}>
            <Text style={styles.badgeText(isSelected)}>인기</Text>
          </View>
        </View>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.companyName(isSelected)} numberOfLines={1}>
          {item?.employer_name || "회사명"}
        </Text>

        <View style={styles.infoContainer}>
          <Text style={styles.jobName(isSelected, item)} numberOfLines={2}>
            {item?.job_title || "직무명"}
          </Text>
          
          <View style={styles.infoWrapper}>
            <View style={styles.locationContainer}>
              <Image 
                source={icons.location} 
                style={styles.locationIcon(isSelected)}
                resizeMode="contain"
              />
              <Text style={styles.location(isSelected)} numberOfLines={1}>
                {item?.job_country || "위치"}
              </Text>
            </View>
          </View>
          
          <View style={styles.footer}>
            <Text style={styles.publisher(isSelected)} numberOfLines={1}>
              {item?.job_publisher || "출처"}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default PopularJobCard;
