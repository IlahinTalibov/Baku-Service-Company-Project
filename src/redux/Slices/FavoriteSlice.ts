import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from '../store'; 
import HomeServices from '../../pages/home/homeService/HomeService';


interface FavoriteState {
  favorites: any[]; 
  loading: boolean; 
  error: string | null; 
}


const initialState: FavoriteState = {
  favorites: [],
  loading: false,
  error: null,
};


export const fetchFavorites = createAsyncThunk(
  'favorites/fetchFavorites',
  async () => {
    const response = await HomeServices.getFavorites(); 
    return response.data; 
  }
);

const favoriteSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {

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
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'error favorite'; 
      });
  },
});


export const selectFavorites = (state: RootState) => state.favorites.favorites;

export default favoriteSlice.reducer;
