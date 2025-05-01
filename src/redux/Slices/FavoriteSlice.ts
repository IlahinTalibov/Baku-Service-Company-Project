import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../store";
import HomeServices from "../../pages/home/homeService/HomeService";

interface FavoriteState {
  favorites: any[];
  favoritesCount: number;  // Favorites count-u əlavə etdik
  loading: boolean;
  error: string | null;
}

const initialState: FavoriteState = {
  favorites: [],
  favoritesCount: 0,  // Başlanğıcda favorites count sıfırdır
  loading: false,
  error: null,
};

export const fetchFavorites = createAsyncThunk(
  "favorites/fetchFavorites",
  async () => {
    const response = await HomeServices.getFavorites();
    return response.data;
  }
);

const favoriteSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    removeFavorite: (state, action) => {
      // Sevimli məhsulu silirik və favorites count-u yeniləyirik
      const productId = action.payload;
      state.favorites = state.favorites.filter(item => item.id !== productId);
      state.favoritesCount = state.favorites.length;  // Yeni count
    },
    clearFavorites: (state) => {
      // Sevimliləri tamamilə silirik və count-u sıfırlayırıq
      state.favorites = [];
      state.favoritesCount = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavorites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.loading = false;
        state.favorites = action.payload;
        state.favoritesCount = action.payload.length;  // Favorites count-u yeniləyirik
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "error favorite";
      });
  },
});

export const { removeFavorite, clearFavorites } = favoriteSlice.actions;
export const selectFavorites = (state: RootState) => state.favorites.favorites;
export const selectFavoritesCount = (state: RootState) => state.favorites.favoritesCount;  // count-u seçirik

export default favoriteSlice.reducer;
