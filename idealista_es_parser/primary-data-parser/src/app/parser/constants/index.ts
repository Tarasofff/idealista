import { SearchCombination } from 'src/libs/types';

export const searchCombinationsExclusions: SearchCombination[] = [
  { propertyType: 'bedrooms', operation: 'sale' }, // sale operation disable for bedrooms
];
