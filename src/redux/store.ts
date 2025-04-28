import { configureStore } from '@reduxjs/toolkit';
import userReducer from './Slices/userSlice';
import basketReducer from './Slices/BasketSlice'; 
import favoriteReducer from './Slices/FavoriteSlice'; 

const store = configureStore({
  reducer: {
    user: userReducer,
    basket: basketReducer, 
    favorites: favoriteReducer,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
