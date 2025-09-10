import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import Navigation from '@src/navigation/navigation';
import Colors from '@src/styles/Colors';
import {BackIcon} from '../icons';

interface IHeaderProps {
  title?: string;
  showBack?: boolean;
  onBackPress?: () => void;
}

export const Header = (props: IHeaderProps): React.JSX.Element => {
  const {title, showBack, onBackPress} = props;

  const insets = useSafeAreaInsets();

  const handleBackNavigation = (): void => {
    Navigation.pop();
  };

  return (
    <View
      style={[
        styles.header,

        {height: 56 + insets.top, paddingTop: insets.top},
      ]}>
      <View style={styles.headerBack}>
        {showBack && (Navigation.canGoBack() || onBackPress) ? (
          <TouchableOpacity onPress={handleBackNavigation}>
            <BackIcon />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.headerCenter}>
        {title?.length !== 0 && <Text style={styles.title}>{title}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
  },
  headerBack: {
    position: 'absolute',
    left: 12,
    minWidth: 24,
    padding: 4,
    zIndex: 999,
  },
  title: {
    fontSize: 20,
    lineHeight: 22,
    alignSelf: 'center',
  },
});
