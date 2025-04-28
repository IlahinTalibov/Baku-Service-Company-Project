import { configureStore } from '@reduxjs/toolkit';
import userReducer from './Slices/userSlice';
import basketReducer from './Slices/BasketSlice'; 
import favoriteReducer from './Slices/FavoriteSlice'; 
import dictionaryReducer from './Slices/dictionarySlice'; 

const store = configureStore({
  reducer: {
    user: userReducer,
    basket: basketReducer, 
    favorites: favoriteReducer,
    translations: dictionaryReducer,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;