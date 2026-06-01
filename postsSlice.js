import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL;

export const fetchFeed = createAsyncThunk('posts/fetchFeed', async (page = 1, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token');
    const { data } = await axios.get(`${API}/api/posts/feed?page=${page}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  } catch (err) { return rejectWithValue(err.response.data); }
});

export const createPost = createAsyncThunk('posts/create', async (postData, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token');
    const { data } = await axios.post(`${API}/api/posts`, postData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data.data;
  } catch (err) { return rejectWithValue(err.response.data); }
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: [], loading: false, error: null, page: 1, hasMore: true },
  reducers: {
    likePostLocally: (state, action) => {
      const post = state.items.find(p => p._id === action.payload.postId);
      if (post) post.likes = action.payload.likes;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeed.pending, (state) => { state.loading = true; })
      .addCase(fetchFeed.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.page === 1 ? action.payload.data : [...state.items, ...action.payload.data];
        state.hasMore = action.payload.page < action.payload.pages;
        state.page = action.payload.page;
      })
      .addCase(fetchFeed.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createPost.fulfilled, (state, action) => { state.items.unshift(action.payload); });
  },
});

export const { likePostLocally } = postsSlice.actions;
export default postsSlice.reducer;
