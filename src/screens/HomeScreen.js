import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TextInput, TouchableOpacity } from 'react-native';
import ProductCard from '../components/ProductCard';
import { fetchProducts, fetchCategories } from '../api/productApi';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const [productsData, categoriesData] = await Promise.all([fetchProducts(), fetchCategories()]);
      setProducts(productsData);
      setCategories(categoriesData);
      setStatus('success');
    } catch (err) {
      setErrorMessage(err.message || 'Terjadi kesalahan saat memuat data.');
      setStatus('error');
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchSearch = product.title.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const renderCategoryChip = (categoryValue, label) => (
    <TouchableOpacity
      key={categoryValue}
      style={[styles.chip, selectedCategory === categoryValue && styles.chipActive]}
      onPress={() => setSelectedCategory(categoryValue)}
    >
      <Text style={[styles.chipText, selectedCategory === categoryValue && styles.chipTextActive]}>{label}</Text>
    </TouchableOpacity>
  );

  if (status === 'loading') {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#B08968" />
        <Text style={styles.statusText}>Memuat produk...</Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{errorMessage}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadData}>
          <Text style={styles.retryText}>Coba Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Cari produk..."
        placeholderTextColor="#B99B84"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <FlatList
        data={[{ slug: 'all', name: 'Semua' }, ...categories]}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.slug}
        renderItem={({ item }) => renderCategoryChip(item.slug, item.name)}
        style={styles.chipList}
        contentContainerStyle={styles.chipListContent}
      />

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => navigation.navigate('ProductDetail', { product: item })} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>Produk tidak ditemukan.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F6' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF9F6', padding: 24 },
  statusText: { marginTop: 10, color: '#B08968' },
  errorText: { color: '#D9534F', textAlign: 'center', marginBottom: 12 },
  retryButton: { backgroundColor: '#B08968', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  retryText: { color: '#fff', fontWeight: '600' },
  searchInput: { margin: 12, backgroundColor: '#FDF6F3', borderWidth: 1, borderColor: '#E5CFC2', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, color: '#4A3226' },
  chipList: { maxHeight: 44, marginBottom: 4 },
  chipListContent: { paddingHorizontal: 12, gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F5E6E0', marginRight: 8, borderWidth: 1, borderColor: '#F0DDD3' },
  chipActive: { backgroundColor: '#B08968', borderColor: '#B08968' },
  chipText: { fontSize: 12, color: '#7A5240' },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  listContent: { paddingHorizontal: 6, paddingBottom: 20 },
  emptyText: { textAlign: 'center', color: '#B08968', marginTop: 40 },
});
