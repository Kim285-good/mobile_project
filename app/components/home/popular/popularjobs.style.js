import { StyleSheet } from "react-native";
import { COLORS, FONT, SIZES, SHADOWS } from "../../../../constants";

const styles = StyleSheet.create({
  container: {
    marginTop: SIZES.xLarge,
    paddingHorizontal: SIZES.medium,
    paddingBottom: SIZES.large,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SIZES.large,
    paddingHorizontal: SIZES.small,
  },
  headerLeft: {
    flex: 1,
  },
  titleContainer: {
    marginBottom: SIZES.small,
  },
  headerTitle: {
    fontSize: SIZES.xxLarge,
    fontFamily: FONT.bold,
    color: COLORS.primary,
    letterSpacing: -0.5,
    marginBottom: SIZES.xSmall,
  },
  titleUnderline: {
    width: 40,
    height: 3,
    backgroundColor: COLORS.tertiary,
    borderRadius: 2,
  },
  headerBtnContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: SIZES.xSmall,
    paddingHorizontal: SIZES.small,
    borderRadius: SIZES.small,
    backgroundColor: COLORS.lightWhite,
  },
  headerBtn: {
    fontSize: SIZES.medium,
    fontFamily: FONT.medium,
    color: COLORS.tertiary,
    marginRight: SIZES.xSmall,
  },
  chevronIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.tertiary,
  },
  cardsContainer: {
    marginTop: SIZES.medium,
  },
  flatListContent: {
    paddingLeft: SIZES.small,
    paddingRight: SIZES.medium,
    paddingVertical: SIZES.small,
  },
  loaderContainer: {
    paddingVertical: SIZES.xxLarge * 2,
    alignItems: "center",
    justifyContent: "center",
  },
  loaderText: {
    marginTop: SIZES.medium,
    fontSize: SIZES.medium,
    fontFamily: FONT.regular,
    color: COLORS.gray,
  },
  errorContainer: {
    paddingVertical: SIZES.xxLarge * 2,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: SIZES.xxLarge,
    marginBottom: SIZES.small,
  },
  errorMessage: {
    fontSize: SIZES.large,
    fontFamily: FONT.bold,
    color: COLORS.primary,
    marginBottom: SIZES.xSmall,
  },
  errorSubMessage: {
    fontSize: SIZES.medium,
    fontFamily: FONT.regular,
    color: COLORS.gray,
  },
});

export default styles;
