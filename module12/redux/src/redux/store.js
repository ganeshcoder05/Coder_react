import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./featchers/counterSlice";
import authReducer from "./featchers/authSlice";

import recipeReduser from  "./featchers/recipe/recipeSlice.js"
import logger from "../middleware/logger.js";
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
    recipes : recipeReduser,
  },
  middleware: (getDefaultMiddleware)=>getDefaultMiddleware().concat(logger)
});