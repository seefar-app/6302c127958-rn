import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  FlatList,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { ProductCard } from '@/components/shared/ProductCard';
import { CategoryCard } from '@/components/shared/CategoryCard';
import { SearchBar } from '@/components/shared/SearchBar';
import { SkeletonGroup } from '@/components/ui/Skeleton';
import { SearchFilters } from '@/types';

const { width } = Dimensions.get('window');
const gridCardWidth = (width - 48) / 2;

const sortOptions = [
  { label: 'Relevance', value: 'relevance' },
  { label: 'Price: Low to High', value: 'price_low' },
  { label: 'Price: High to Low', value: 'price_high' },
  { label: 'Rating', value: 'rating' },
  { label: 'Newest', value: 'newest' },
];

export default function SearchScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const {
    products,
    categories,
    searchQuery,
    searchResults,
    searchFilters,
    searchProducts,
    isLoading,
  } = useStore();

  const [query, setQuery] = useState(searchQuery);
  const [filters, setFilters] = useState<SearchFilters>(searchFilters);
  const [showFilters, setShowFilters] = useState(false);

  const displayProducts = query || Object.keys(filters).length > 0 ? searchResults : products;

  const handleSearch = useCallback(() => {
    searchProducts(query, filters);
  }, [query, filters]);

  const handleFilterPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShowFilters(!showFilters);
  };

  const applyFilter = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    searchProducts(query, newFilters);
  };

  const handleCategoryPress = (categoryName: string) => {
    const newFilters = { ...filters, category: categoryName };
    applyFilter(newFilters);
  };

  const handleSortChange = (sortBy: SearchFilters['sortBy']) => {
    const newFilters = { ...filters, sortBy };
    applyFilter(newFilters);
  };

  const clearFilters = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setFilters({});
    setQuery('');
    searchProducts('', {});
  };

  const renderProduct = ({ item, index }: { item: any; index: number }) => (
    <ProductCard
      product={item}
      variant="grid"
      index={index}
      onPress={() => router.push(`/product/${item.id}`)}
    />
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <SearchBar
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            searchProducts(text, filters);
          }}
          onSubmit={handleSearch}
          onFilterPress={handleFilterPress}
          autoFocus
        />

        {/* Categories Quick Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesFilter}
        >
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setFilters({ ...filters, category: undefined });
              searchProducts(query, { ...filters, category: undefined });
            }}
            style={[
              styles.categoryChip,
              !filters.category && { backgroundColor: theme.primary },
              filters.category && { backgroundColor: theme.backgroundSecondary },
            ]}
          >
            <Text
              style={[
                styles.categoryChipText,
                { color: !filters.category ? '#fff' : theme.text },
              ]}
            >
              All
            </Text>
          </Pressable>
          {categories.map((category) => (
            <Pressable
              key={category.id}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                handleCategoryPress(category.name);
              }}
              style={[
                styles.categoryChip,
                filters.category === category.name && { backgroundColor: theme.primary },
                filters.category !== category.name && { backgroundColor: theme.backgroundSecondary },
              ]}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  { color: filters.category === category.name ? '#fff' : theme.text },
                ]}
              >
                {category.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Sort & Filter Row */}
        <View style={styles.filterRow}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {sortOptions.map((option) => (
              <Pressable
                key={option.value}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  handleSortChange(option.value as SearchFilters['sortBy']);
                }}
                style={[
                  styles.sortChip,
                  filters.sortBy === option.value && { backgroundColor: theme.primaryLight },
                  { borderColor: filters.sortBy === option.value ? theme.primary : theme.border },
                ]}
              >
                <Text
                  style={[
                    styles.sortChipText,
                    { color: filters.sortBy === option.value ? theme.primary : theme.textSecondary },
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          {(query || Object.keys(filters).length > 0) && (
            <Pressable onPress={clearFilters} style={styles.clearButton}>
              <Text style={[styles.clearText, { color: theme.error }]}>Clear</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* Results */}
      <View style={styles.results}>
        <Text style={[styles.resultsCount, { color: theme.textSecondary }]}>
          {displayProducts.length} products found
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.skeletonContainer}>
          <SkeletonGroup type="product" count={4} />
        </View>
      ) : displayProducts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="search-outline" size={64} color={theme.textTertiary} />
          <Text style={[styles.emptyTitle, { color: theme.text }]}>No products found</Text>
          <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
            Try adjusting your search or filters
          </Text>
        </View>
      ) : (
        <FlatList
          data={displayProducts}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.productsGrid}
          columnWrapperStyle={styles.gridRow}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  categoriesFilter: {
    paddingTop: 16,
    paddingBottom: 8,
    gap: 8,
    flexDirection: 'row',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
  },
  sortChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    marginRight: 8,
  },
  sortChipText: {
    fontSize: 12,
    fontWeight: '500',
  },
  clearButton: {
    paddingHorizontal: 12,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
  },
  results: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  resultsCount: {
    fontSize: 14,
  },
  productsGrid: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  gridRow: {
    justifyContent: 'space-between',
  },
  skeletonContainer: {
    paddingHorizontal: 20,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
});