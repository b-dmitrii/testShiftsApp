import Colors from '@src/styles/Colors';
import React, {FC} from 'react';
import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';

interface InfoRowProps {
  rowKey: string;
  value: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export const InfoRow: FC<InfoRowProps> = (props): React.JSX.Element => {
  const {rowKey, value, containerStyle} = props;

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.key}>{`${rowKey}: `}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    maxWidth: '85%',
  },
  key: {
    fontSize: 16,
    lineHeight: 18,
  },
  value: {
    fontSize: 16,
    lineHeight: 18,
    color: Colors.darkGray,
    marginLeft: 10,
  },
});
