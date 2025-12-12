import { StyleSheet } from "react-native";

import { COLORS, FONT, SHADOWS, SIZES } from "../../../../../constants";

const styles = StyleSheet.create({
  container: (isSelected, item, isFirst) => ({
    width: 280,
    padding: SIZES.large,
    backgroundColor: isSelected ? COLORS.primary : "#FFF",
    borderRadius: 16,
    marginLeft: isFirst ? 0 : SIZES.medium,
    justifyContent: "space-between",
    ...SHADOWS.medium,
    shadowColor: isSelected ? COLORS.primary : "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: isSelected ? 0.3 : 0.15,
    shadowRadius: 8,
    elevation: isSelected ? 8 : 5,
    borderWidth: isSelected ? 2 : 0,
    borderColor: isSelected ? COLORS.tertiary : "transparent",
  }),
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SIZES.medium,
  },
  logoContainer: (isSelected, item) => ({
    width: 56,
    height: 56,
    backgroundColor: isSelected ? "#FFF" : COLORS.lightWhite,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.small,
  }),
  logoImage: {
    width: "75%",
    height: "75%",
  },
  badgeContainer: {
    alignItems: "flex-end",
  },
  badge: (isSelected) => ({
    backgroundColor: isSelected ? COLORS.tertiary : COLORS.tertiary + "20",
    paddingHorizontal: SIZES.small,
    paddingVertical: SIZES.xSmall / 2,
    borderRadius: 8,
  }),
  badgeText: (isSelected) => ({
    fontSize: SIZES.xSmall,
    fontFamily: FONT.bold,
    color: isSelected ? "#FFF" : COLORS.tertiary,
  }),
  contentContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  companyName: (isSelected) => ({
    fontSize: SIZES.small + 1,
    fontFamily: FONT.medium,
    color: isSelected ? "rgba(255,255,255,0.8)" : COLORS.gray,
    marginBottom: SIZES.small,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  }),
  infoContainer: {
    marginTop: SIZES.small,
  },
  jobName: (isSelected, item) => ({
    fontSize: SIZES.large + 2,
    fontFamily: FONT.bold,
    color: isSelected ? "#FFF" : COLORS.primary,
    lineHeight: SIZES.large + 8,
    marginBottom: SIZES.small,
    letterSpacing: -0.3,
  }),
  infoWrapper: {
    marginTop: SIZES.small,
    marginBottom: SIZES.medium,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SIZES.xSmall,
  },
  locationIcon: (isSelected) => ({
    width: 14,
    height: 14,
    marginRight: SIZES.xSmall,
    tintColor: isSelected ? "rgba(255,255,255,0.7)" : COLORS.gray,
  }),
  location: (isSelected) => ({
    fontSize: SIZES.small + 1,
    fontFamily: FONT.regular,
    color: isSelected ? "rgba(255,255,255,0.8)" : COLORS.gray,
    flex: 1,
  }),
  footer: {
    marginTop: SIZES.small,
    paddingTop: SIZES.small,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
  },
  publisher: (isSelected) => ({
    fontSize: SIZES.small,
    fontFamily: FONT.regular,
    color: isSelected ? "rgba(255,255,255,0.6)" : COLORS.gray2,
  }),
});

export default styles;
