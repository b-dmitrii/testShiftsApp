import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

import Colors from '../styles/Colors';

import Navigation from './navigation';

import {Stacks} from './consts';
import {ShiftsStack} from './stacks';

const Stack = createStackNavigator();

const Navigator = (): JSX.Element => (
  <NavigationContainer
    ref={Navigation.navigationRef}
    theme={{
      ...DefaultTheme,
      colors: {
        ...DefaultTheme.colors,
        background: Colors.transparent,
      },
    }}>
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={Stacks.SHIFTS} component={ShiftsStack} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default Navigator;
