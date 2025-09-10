import React, {FC, memo} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';

import {IShift} from '@src/store/shift/types';

import Navigation from '@src/navigation/navigation';
import {Screens} from '@src/navigation/consts';
import Colors from '@src/styles/Colors';
import {InfoRow} from './InfoRow';

interface IShiftItem {
  item: IShift;
}

const ShiftItem: FC<IShiftItem> = (props): React.JSX.Element => {
  const {item} = props;

  const onPressCard = () => {
    Navigation.navigate(Screens.SHIFT, {item});
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.container}
      onPress={onPressCard}>
      <View style={styles.directionRow}>
        <Image
          source={{uri: item.logo}}
          width={50}
          height={50}
          resizeMode="cover"
        />
        <Text
          style={[styles.price, styles.title]}>{`${item.priceWorker} ₽`}</Text>
      </View>

      <View style={styles.directionRow}>
        <View>
          <InfoRow
            rowKey={'Дата начала смены'}
            value={item.dateStartByCity}
            containerStyle={styles.infoRowContainer}
          />
          <InfoRow
            rowKey={'Время'}
            value={`c ${item.timeStartByCity} до ${item.timeEndByCity}`}
            containerStyle={styles.infoRowContainer}
          />
        </View>
      </View>
      <InfoRow
        rowKey={'Количество людей'}
        value={`${item.currentWorkers} из ${item.planWorkers}`}
        containerStyle={styles.infoRowContainer}
      />
      {item.customerRating ? <Text>{item.customerRating}</Text> : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    padding: 10,
    marginBottom: 16,
    borderRadius: 12,
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
  },
  directionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    lineHeight: 25,
    letterSpacing: 1,
  },
  subTitle: {
    fontSize: 16,
    lineHeight: 18,
    marginBottom: 5,
  },
  price: {
    color: Colors.orange,
  },
  workerContainer: {
    alignItems: 'flex-end',
  },
  infoRowContainer: {
    marginBottom: 12,
  },
});

export default memo(ShiftItem);
