import { Image, StyleSheet, View } from 'react-native';

const pawIcon = require('../../../assets/paw-navbar-icon.png');

export function PawIcon({ size = 32 }) {
  return (
    <View style={[styles.frame, { width: size, height: size, minWidth: size, minHeight: size }]}>
      <Image source={pawIcon} style={styles.image} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flexShrink: 0,
    overflow: 'visible',
  },
  image: {
    height: '100%',
    width: '100%',
  },
});
