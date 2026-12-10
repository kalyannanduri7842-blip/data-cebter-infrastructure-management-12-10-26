import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UserRole =
  | 'SUPER_ADMIN'
  | 'DC_MANAGER'
  | 'INFRA_ENGINEER'
  | 'NETWORK_ADMIN'
  | 'POWER_ENGINEER'
  | 'COOLING_ENGINEER'
  | 'SECURITY_OFFICER'
  | 'OPS_TECHNICIAN'
  | 'AUDITOR';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  dataCenterId?: string;
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
}

const savedUser = localStorage.getItem('datacore_user');
const initialState: AuthState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  accessToken: localStorage.getItem('datacore_token'),
  refreshToken: localStorage.getItem('datacore_refresh'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession: (
      state,
      action: PayloadAction<{ user: AuthUser; accessToken: string; refreshToken?: string }>
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      if (action.payload.refreshToken) {
        state.refreshToken = action.payload.refreshToken;
        localStorage.setItem('datacore_refresh', action.payload.refreshToken);
      }
      localStorage.setItem('datacore_user', JSON.stringify(action.payload.user));
      localStorage.setItem('datacore_token', action.payload.accessToken);
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      localStorage.removeItem('datacore_user');
      localStorage.removeItem('datacore_token');
      localStorage.removeItem('datacore_refresh');
    },
  },
});

export const { setSession, logout } = authSlice.actions;
export const store = configureStore({ reducer: { auth: authSlice.reducer } });
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
