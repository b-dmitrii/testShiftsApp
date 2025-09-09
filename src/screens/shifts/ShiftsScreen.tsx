import {useEffect} from 'react';
import {Text, View} from 'react-native';

import {shiftStore} from '@src/store/shift/shiftStore';

export const ShiftsScreen = (): JSX.Element => {
  useEffect(() => {
    shiftStore.fetchLocationAndData();
  }, []);

  return (
    <View>
      <Text>shifts</Text>
    </View>
  );
};
