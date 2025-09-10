import {useEffect, useState} from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {FlatList, RefreshControl} from 'react-native-gesture-handler';
import {observer} from 'mobx-react-lite';

import {shiftStore} from '@src/store/shift/shiftStore';

import Colors from '@src/styles/Colors';
import ShiftItem from './components/ShiftItem';

export const ShiftsScreen = observer((): JSX.Element => {
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useEffect(() => {
    shiftStore.getLocationAndData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);

    shiftStore.getLocationAndData();

    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  if (shiftStore.isLoading && !refreshing) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator color={Colors.black} />
      </View>
    );
  }

  return (
    <FlatList
      data={shiftStore.shift}
      windowSize={10}
      maxToRenderPerBatch={10}
      showsVerticalScrollIndicator={false}
      keyExtractor={key => key.id}
      renderItem={({item}) => <ShiftItem item={item} />}
      refreshControl={
        <RefreshControl
          colors={[Colors.black]}
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      }
      contentContainerStyle={styles.listContainer}
    />
  );
});

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  listContainer: {
    paddingHorizontal: 16,
    backgroundColor: Colors.white,
    height: '100%',
  },
});
