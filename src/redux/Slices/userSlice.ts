import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  isUser: boolean;
  isLogin: boolean;
  isRegister: boolean;
  isForgetPassword: boolean;
  isRecoveryPassword: boolean;
  isOtpVerified: boolean;
}

const initialState: UserState = {
  isLogin: true,
  isUser: false,
  isRegister: false,
  isForgetPassword: false,
  isRecoveryPassword: false,
  isOtpVerified: false,

};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setIsUser(state, action: PayloadAction<boolean>) {
      state.isUser = action.payload;
    },
    setIsRegister(state, action: PayloadAction<boolean>) {
      state.isRegister = action.payload;
    },
    setIsLogin(state, action: PayloadAction<boolean>) {
      state.isLogin = action.payload;
    },
    setIsForgetPassword(state, action: PayloadAction<boolean>) {
      state.isForgetPassword = action.payload;
    },
    setIsRecoveryPassword(state, action: PayloadAction<boolean>) {
      state.isRecoveryPassword = action.payload;
    },
    setIsOtpVerified(state, action: PayloadAction<boolean>) {
      state.isOtpVerified = action.payload;
    },

  },
});

export const { setIsUser, setIsRegister, setIsLogin, setIsForgetPassword, setIsRecoveryPassword, setIsOtpVerified } = userSlice.actions;
export default userSlice.reducer;