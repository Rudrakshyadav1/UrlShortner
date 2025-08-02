import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login_redux: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logout_redux: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { login_redux,logout_redux } = authSlice.actions;
export default authSlice.reducer;