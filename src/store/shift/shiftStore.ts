import {makeAutoObservable, runInAction} from 'mobx';
import Geolocation from '@react-native-community/geolocation';

import api from '@src/api/api';
import {ICoordinates, IShift} from './types';

class ShiftStore {
  shift: IShift[] = [];
  isLoading: boolean = false;
  error: Error | string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  fetchLocationAndData = async () => {
    this.isLoading = true;
    this.error = null;

    Geolocation.getCurrentPosition(
      async pos => {
        const coords: ICoordinates = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };

        try {
          const response = await api.get(
            `/shifts/map-list-unauthorized?latitude=${coords.latitude}&longitude=${coords.longitude}`,
          );

          runInAction(() => {
            this.shift = response.data;
            this.isLoading = false;
          });
        } catch (err: any) {
          runInAction(() => {
            this.error = err.message;
            this.isLoading = false;
          });
        }
      },
      err => {
        runInAction(() => {
          this.error = err.message;
          this.isLoading = false;
        });
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };
}

export const shiftStore = new ShiftStore();
