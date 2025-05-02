import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage
import userReducer from "./Slices/userSlice";
import basketReducer from "./Slices/BasketSlice";
import favoriteReducer from "./Slices/FavoriteSlice";
import dictionaryReducer from "./Slices/dictionarySlice";

// Persist olunacaq reducer-ləri təyin et
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["basket", "favorites"], // yalnız bu reducer-lər yadda saxlanacaq
};

const rootReducer = combineReducers({
  user: userReducer,
  basket: basketReducer,
  favorites: favoriteReducer,
  translations: dictionaryReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // redux-persist ilə uyğunsuzluğu aradan qaldırır
    }),
});

export const persistor = persistStore(store);
export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
