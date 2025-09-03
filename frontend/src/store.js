import { configureStore } from "@reduxjs/toolkit";

// We'll create and import these slices later
// import authReducer from './slices/authSlice';
// import relationshipReducer from './slices/relationshipSlice';
// import profileReducer from './slices/profileSlice';
// import treeReducer from './slices/treeSlice';

// For now, we'll create a simple store with a placeholder reducer
const placeholderReducer = (state = {}, action) => {
  return state;
};

const store = configureStore({
  reducer: {
    placeholder: placeholderReducer,
    // auth: authReducer,
    // relationships: relationshipReducer,
    // profile: profileReducer,
    // tree: treeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  devTools: process.env.NODE_ENV !== "production",
});

export default store;
