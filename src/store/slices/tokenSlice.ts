import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TokenSliceState } from '@/types';

const initialState: TokenSliceState = {
  accessToken: '',
  refreshToken: '',
};

export const tokenSlice = createSlice({
  name: 'tokenState',
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<TokenSliceState>) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
    },
    removeToken: (state) => {
      state.accessToken = '';
      state.refreshToken = '';
    },
  },
});

export const { setToken, removeToken } = tokenSlice.actions;
export default tokenSlice.reducer;
