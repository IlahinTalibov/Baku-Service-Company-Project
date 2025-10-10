import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage
import userReducer from "./Slices/userSlice";
import basketReducer from "./Slices/BasketSlice";
import favoriteReducer from "./Slices/FavoriteSlice";
import dictionaryReducer from "./Slices/dictionarySlice";
import languageReducer from "./Slices/languageSlice";
import themeReducer from "./Slices/ThemeSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["basket", "favorites", "theme"],
};

const rootReducer = combineReducers({
  user: userReducer,
  basket: basketReducer,
  favorites: favoriteReducer,
  translations: dictionaryReducer,
  language: languageReducer,
  theme: themeReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
