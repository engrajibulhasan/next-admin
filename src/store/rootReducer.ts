import { combineReducers } from '@reduxjs/toolkit';
import { apiService } from './services';
import { counterSlice } from './slices/counterSlice';

export const rootReducer = combineReducers({
  counter: counterSlice.reducer,
  [apiService.reducerPath]: apiService.reducer,
});
