import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';

export default function WishlistScreen({ navigation }) {
  const { wishlist, removeFromWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Wishlist Kosong</Text>
        <Text style={styles.subtitle}>Barang yang kamu simpan akan muncul di sini.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={wishlist}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('Home', { screen: 'ProductDetail', params: { product: item } })}
            onLongPress={() => removeFromWishlist(item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F6', paddingTop: 12 },
  centered: { flex: 1, backgroundColor: '#FFF9F6', alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: '700', color: '#4A3226' },
  subtitle: { fontSize: 13, color: '#B08968', marginTop: 8, textAlign: 'center' },
  listContent: { paddingHorizontal: 6, paddingBottom: 20 },
});