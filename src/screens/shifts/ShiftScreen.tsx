import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {useRoute} from '@react-navigation/native';
import {ShiftRouteProps} from '@src/types/stackParams/shiftStackParams';

import Colors from '@src/styles/Colors';
import {Header} from '@src/component/base/Header';
import {InfoRow} from './components/InfoRow';

export const ShiftScreen = () => {
  const {item} = useRoute<ShiftRouteProps>().params;
  return (
    <>
      <Header showBack title="Смена" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Image
            source={{uri: item.logo}}
            width={50}
            height={50}
            resizeMode="cover"
          />
          <Text style={styles.title}>{item.companyName}</Text>
        </View>
        <InfoRow
          rowKey={'Адрес'}
          value={item.address}
          containerStyle={styles.infoRowContainer}
        />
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
        {item.workTypes.map(type => (
          <InfoRow
            key={type.id}
            rowKey="Услуга"
            value={type.name}
            containerStyle={styles.infoRowContainer}
          />
        ))}

        <InfoRow
          rowKey={'Количество людей'}
          value={`${item.currentWorkers} из ${item.planWorkers}`}
          containerStyle={styles.infoRowContainer}
        />

        <InfoRow
          rowKey={'Сумма выплаты'}
          value={`${item.priceWorker} ₽`}
          containerStyle={styles.infoRowContainer}
        />

        {item.customerFeedbacksCount ? (
          <InfoRow
            rowKey={'Количество отзывов'}
            value={`${item.customerFeedbacksCount}`}
            containerStyle={styles.infoRowContainer}
          />
        ) : null}

        {item.customerRating ? (
          <InfoRow
            rowKey={'Рейтинг'}
            value={`${item.customerRating}`}
            containerStyle={styles.infoRowContainer}
          />
        ) : null}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 25,
    lineHeight: 30,
    marginLeft: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoRowContainer: {
    marginBottom: 12,
  },
});
