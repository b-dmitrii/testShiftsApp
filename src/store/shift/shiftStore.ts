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

  getLocationAndData = async () => {
    this.isLoading = true;
    this.error = null;

    Geolocation.getCurrentPosition(
      async pos => {
        const coords: ICoordinates = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };

        await this.getShifts(coords);
      },
      async err => {
        await this.getShifts(null);
        runInAction(() => {
          this.isLoading = false;
        });
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  private getShifts = async (coords: ICoordinates | null) => {
    const defaultCoord: ICoordinates = {
      longitude: 38.987221,
      latitude: 45.039268,
    };

    try {
      const {data} = await api.get(
        `/shifts/map-list-unauthorized?latitude=${
          coords?.latitude ?? defaultCoord.latitude
        }&longitude=${coords?.longitude ?? defaultCoord.longitude}`,
      );

      runInAction(() => {
        this.shift = data.data;
        this.isLoading = false;
      });
    } catch (err: any) {
      runInAction(() => {
        this.error = err.message;
        this.isLoading = false;
      });
    }
  };
}

export const shiftStore = new ShiftStore();
