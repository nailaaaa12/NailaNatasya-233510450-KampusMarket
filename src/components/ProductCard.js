import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <Text style={styles.category}>{product.category}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>${product.price}</Text>
          <View style={styles.ratingBox}>
            <Text style={styles.rating}>⭐ {product.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: '#FFF9F6', borderRadius: 14, margin: 6, overflow: 'hidden', borderWidth: 1, borderColor: '#F0DDD3', maxWidth: '47%' },
  image: { width: '100%', height: 120, backgroundColor: '#F5E6E0' },
  info: { padding: 10 },
  title: { fontSize: 13, fontWeight: '600', color: '#4A3226', minHeight: 34 },
  category: { fontSize: 11, color: '#B08968', marginTop: 2, textTransform: 'capitalize' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  price: { fontSize: 14, fontWeight: '700', color: '#8B5E3C' },
  ratingBox: { backgroundColor: '#F5E6E0', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  rating: { fontSize: 11, color: '#7A5240' },
});
