import { StyleSheet } from 'react-native';
import { COLORS, FONT, SIZES, SHADOWS } from '../constants';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightWhite,
  },
  searchInfo: {
    padding: SIZES.medium,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray2,
  },
  searchQuery: {
    fontFamily: FONT.bold,
    fontSize: SIZES.large,
    color: COLORS.primary,
    marginBottom: SIZES.xSmall,
  },
  searchType: {
    fontFamily: FONT.regular,
    fontSize: SIZES.medium,
    color: COLORS.gray,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SIZES.xxLarge * 2,
  },
  loaderText: {
    marginTop: SIZES.medium,
    fontFamily: FONT.regular,
    fontSize: SIZES.medium,
    color: COLORS.gray,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SIZES.xLarge,
  },
  errorText: {
    fontFamily: FONT.medium,
    fontSize: SIZES.large,
    color: COLORS.tertiary,
    marginBottom: SIZES.medium,
    textAlign: 'center',
  },
  retryButton: {
    paddingVertical: SIZES.medium,
    paddingHorizontal: SIZES.large,
    backgroundColor: COLORS.tertiary,
    borderRadius: SIZES.medium,
    marginTop: SIZES.medium,
  },
  retryButtonText: {
    fontFamily: FONT.bold,
    fontSize: SIZES.medium,
    color: COLORS.white,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SIZES.xLarge,
  },
  emptyText: {
    fontFamily: FONT.bold,
    fontSize: SIZES.large,
    color: COLORS.primary,
    marginBottom: SIZES.small,
  },
  emptySubText: {
    fontFamily: FONT.regular,
    fontSize: SIZES.medium,
    color: COLORS.gray,
  },
  listContainer: {
    padding: SIZES.medium,
  },
  resultCount: {
    fontFamily: FONT.bold,
    fontSize: SIZES.medium,
    color: COLORS.primary,
    marginBottom: SIZES.medium,
    paddingHorizontal: SIZES.small,
  },
  resultCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.medium,
    padding: SIZES.medium,
    marginBottom: SIZES.medium,
    ...SHADOWS.medium,
  },
  cardHeader: {
    marginBottom: SIZES.small,
  },
  companyInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.xSmall,
  },
  companyName: {
    fontFamily: FONT.bold,
    fontSize: SIZES.large,
    color: COLORS.primary,
    flex: 1,
    marginRight: SIZES.small,
  },
  similarityBadge: {
    backgroundColor: COLORS.tertiary + '20',
    paddingVertical: SIZES.xSmall / 2,
    paddingHorizontal: SIZES.small,
    borderRadius: SIZES.small,
  },
  similarityText: {
    fontFamily: FONT.bold,
    fontSize: SIZES.small,
    color: COLORS.tertiary,
  },
  matchedField: {
    fontFamily: FONT.regular,
    fontSize: SIZES.small,
    color: COLORS.gray,
  },
  jobTitle: {
    fontFamily: FONT.medium,
    fontSize: SIZES.medium,
    color: COLORS.secondary,
    marginBottom: SIZES.small,
  },
  productContainer: {
    marginBottom: SIZES.small,
  },
  productLabel: {
    fontFamily: FONT.medium,
    fontSize: SIZES.small,
    color: COLORS.gray,
    marginBottom: SIZES.xSmall / 2,
  },
  productText: {
    fontFamily: FONT.regular,
    fontSize: SIZES.medium,
    color: COLORS.primary,
  },
  cardFooter: {
    marginTop: SIZES.small,
    paddingTop: SIZES.small,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray2,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.xSmall,
  },
  locationIcon: {
    width: 14,
    height: 14,
    marginRight: SIZES.xSmall,
    tintColor: COLORS.gray,
  },
  locationText: {
    fontFamily: FONT.regular,
    fontSize: SIZES.small,
    color: COLORS.gray,
    flex: 1,
  },
  phoneText: {
    fontFamily: FONT.regular,
    fontSize: SIZES.small,
    color: COLORS.gray,
  },
});

export default styles;

