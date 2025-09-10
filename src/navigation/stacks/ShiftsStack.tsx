import {createStackNavigator} from '@react-navigation/stack';

import {Screens} from '../consts';
import {ShiftsScreen} from '@src/screens/shifts/ShiftsScreen';
import {ShiftScreen} from '@src/screens/shifts/ShiftScreen';

const Stack = createStackNavigator();

const AuthStack = (): JSX.Element => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name={Screens.SHIFTS} component={ShiftsScreen} />
    <Stack.Screen name={Screens.SHIFT} component={ShiftScreen} />
  </Stack.Navigator>
);
export default AuthStack;
