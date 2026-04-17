import { configureStore } from "@reduxjs/toolkit";
import HeroSlice from "./fetcher/HeroSlice"


const store = configureStore({
  reducer: {
    hero : HeroSlice,
  },
});

export default store;

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch