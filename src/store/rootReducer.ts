import { combineReducers } from '@reduxjs/toolkit';

import { apiService } from './services';
import { counterSlice } from './slices/counterSlice';
import { tokenSlice } from './slices/tokenSlice';

export const rootReducer = combineReducers({
  counterState: counterSlice.reducer,
  tokenState: tokenSlice.reducer,
  [apiService.reducerPath]: apiService.reducer,
});
