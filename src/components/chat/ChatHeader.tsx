import React from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE, FONTS, BORDER_RADIUS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';

interface ChatHeaderProps {
  onNewChat: () => void;
  isSearching: boolean;
  searchQuery: string;
  onSearchToggle: () => void;
  onSearchChange: (query: string) => void;
  matchCount: number;
  currentMatchIndex: number;
  onNextMatch: () => void;
  onPrevMatch: () => void;
}

export default function ChatHeader({
  onNewChat,
  isSearching,
  searchQuery,
  onSearchToggle,
  onSearchChange,
  matchCount,
  currentMatchIndex,
  onNextMatch,
  onPrevMatch,
}: ChatHeaderProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();

  if (isSearching) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.surface,
            borderBottomColor: colors.border,
            paddingTop: insets.top + SPACING.xs,
          },
        ]}
      >
        <TouchableOpacity
          onPress={onSearchToggle}
          activeOpacity={0.7}
          style={styles.searchBackBtn}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>

        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.background,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
          placeholder="Search messages..."
          placeholderTextColor={colors.textMuted}
          value={searchQuery}
          onChangeText={onSearchChange}
          autoFocus
          returnKeyType="search"
        />

        {searchQuery.length > 0 && (
          <Text style={[styles.matchCount, { color: colors.textMuted }]}>
            {matchCount > 0 ? `${currentMatchIndex + 1}/${matchCount}` : '0'}
          </Text>
        )}

        <TouchableOpacity
          onPress={onPrevMatch}
          activeOpacity={0.7}
          disabled={matchCount === 0}
          style={styles.navBtn}
        >
          <Ionicons
            name="chevron-up"
            size={20}
            color={matchCount > 0 ? colors.text : colors.textMuted}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onNextMatch}
          activeOpacity={0.7}
          disabled={matchCount === 0}
          style={styles.navBtn}
        >
          <Ionicons
            name="chevron-down"
            size={20}
            color={matchCount > 0 ? colors.text : colors.textMuted}
          />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderBottomColor: colors.border,
          paddingTop: insets.top + SPACING.xs,
        },
      ]}
    >
      <View style={styles.left}>
        <View style={styles.logoWrap}>
          <Image
            source={
              isDark
                ? require('../../../assets/logodark.png')
                : require('../../../assets/logolight.png')
            }
            style={styles.logo}
            resizeMode="cover"
          />
        </View>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Saarathi</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            Your guide
          </Text>
        </View>
      </View>
      <View style={styles.right}>
        <TouchableOpacity
          onPress={onSearchToggle}
          activeOpacity={0.7}
          style={[styles.iconBtn, { backgroundColor: colors.primaryLight }]}
        >
          <Ionicons name="search-outline" size={20} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onNewChat}
          activeOpacity={0.7}
          style={[styles.iconBtn, { backgroundColor: colors.primaryLight }]}
        >
          <Ionicons name="create-outline" size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  logoWrap: {
    width: 36,
    height: 36,
    borderRadius: 8,
    overflow: 'hidden',
  },
  logo: {
    width: 36,
    height: 36,
  },
  title: {
    fontSize: FONT_SIZE.subtitle,
    fontFamily: FONTS.bold,
  },
  subtitle: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.regular,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBackBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderRadius: BORDER_RADIUS.xl,
    paddingHorizontal: SPACING.md,
    paddingVertical: 0,
    textAlignVertical: 'center',
    fontSize: FONT_SIZE.body,
    borderWidth: 1,
    marginHorizontal: SPACING.xs,
    fontFamily: FONTS.regular,
  },
  matchCount: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
    marginHorizontal: SPACING.xs,
    minWidth: 28,
    textAlign: 'center',
  },
  navBtn: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
