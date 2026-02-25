import React, { useMemo } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';

const ICONS: Array<keyof typeof Ionicons.glyphMap> = [
  'leaf-outline',
  'flower-outline',
  'sunny-outline',
  'heart-outline',
  'star-outline',
  'water-outline',
  'sparkles-outline',
  'flame-outline',
  'globe-outline',
  'moon-outline',
  'cloud-outline',
  'rose-outline',
  'diamond-outline',
  'infinite-outline',
  'compass-outline',
  'bonfire-outline',
];

const COLS = 5;
const ICON_SIZE = 20;
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CELL_WIDTH = SCREEN_WIDTH / COLS;
const ROWS = Math.ceil(SCREEN_HEIGHT / CELL_WIDTH) + 2;

export default function BackgroundPattern() {
  const isDark = useThemeStore((s) => s.isDark);
  // Light: #94A3B1 at ~30% opacity → 4D hex
  // Dark: #5E7181 at ~22% opacity → 38 hex
  const iconColor = isDark ? '#5E718138' : '#94A3B14D';

  const cells = useMemo(() => {
    const result = [];
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const idx = (row * COLS + col) % ICONS.length;
        const staggerX = row % 2 === 1 ? CELL_WIDTH / 2 : 0;
        result.push({
          key: `${row}-${col}`,
          name: ICONS[idx],
          top: row * CELL_WIDTH,
          left: col * CELL_WIDTH + staggerX,
        });
      }
    }
    return result;
  }, []);

  return (
    <View style={styles.container} pointerEvents="none">
      {cells.map((cell) => (
        <View
          key={cell.key}
          style={[
            styles.cell,
            {
              top: cell.top,
              left: cell.left,
              width: CELL_WIDTH,
              height: CELL_WIDTH,
            },
          ]}
        >
          <Ionicons name={cell.name} size={ICON_SIZE} color={iconColor} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  cell: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
