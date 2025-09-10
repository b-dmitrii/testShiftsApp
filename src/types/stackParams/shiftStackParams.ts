import { type RouteProp } from '@react-navigation/native';
import { type Screens } from '@src/navigation/consts';
import { IShift } from '@src/store/shift/types';

export type ShiftStackParamsList = {
    [Screens.SHIFT]: {
        item: IShift;
       
    };
};

export type ShiftRouteProps = RouteProp<
    ShiftStackParamsList,
    Screens.SHIFT
>;
