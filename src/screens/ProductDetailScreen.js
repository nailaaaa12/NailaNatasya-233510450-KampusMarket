import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Alert } from 'react-native';
import AppButton from '../components/AppButton';
import { useWishlist } from '../context/WishlistContext';

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const { addToWishlist, isInWishlist } = useWishlist();
  const alreadyAdded = isInWishlist(product.id);

  const handleAddToWishlist = () => {
    addToWishlist(product);
    Alert.alert('Berhasil', `${product.title} ditambahkan ke Wishlist.`);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>⭐ {product.rating}</Text>
          <Text style={styles.metaText}>Stok: {product.stock}</Text>
          <Text style={styles.metaText}>Merek: {product.brand || '-'}</Text>
        </View>
        <Text style={styles.sectionTitle}>Deskripsi</Text>
        <Text style={styles.description}>{product.description}</Text>
        <AppButton
          title={alreadyAdded ? 'Sudah di Wishlist' : 'Tambahkan ke Wishlist'}
          onPress={handleAddToWishlist}
          disabled={alreadyAdded}
          style={styles.button}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F6' },
  image: { width: '100%', height: 260, backgroundColor: '#F5E6E0' },
  content: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700', color: '#4A3226' },
  category: { fontSize: 13, color: '#B08968', textTransform: 'capitalize', marginTop: 4 },
  price: { fontSize: 22, fontWeight: '800', color: '#8B5E3C', marginTop: 10 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginTop: 12 },
  metaText: { fontSize: 12, color: '#7A5240' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#4A3226', marginTop: 20, marginBottom: 6 },
  description: { fontSize: 13, color: '#6B4F3F', lineHeight: 20 },
  button: { marginTop: 24 },
});