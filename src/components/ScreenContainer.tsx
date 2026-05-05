import React, { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle, ScrollView } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { colors } from '../theme';

interface Props {
  children: ReactNode;
  scroll?: boolean;
  background?: 'white' | 'black' | 'surface';
  edges?: Edge[];
  contentStyle?: ViewStyle;
  noPadding?: boolean;
}

export const ScreenContainer: React.FC<Props> = ({
  children,
  scroll = false,
  background = 'white',
  edges = ['top'],
  contentStyle,
  noPadding,
}) => {
  const bg =
    background === 'black'
      ? colors.black
      : background === 'surface'
        ? colors.surface
        : colors.white;

  const containerStyle = [styles.container, { backgroundColor: bg }];
  const innerStyle = [{ flexGrow: 1 }, contentStyle];

  if (scroll) {
    return (
      <SafeAreaView style={containerStyle} edges={edges}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={innerStyle}
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="never"
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={containerStyle} edges={edges}>
      <View style={[{ flex: 1 }, !noPadding && styles.padded, contentStyle]}>{children}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  padded: { paddingHorizontal: 0 },
});
