import {configureStore} from '@reduxjs/toolkit';
import UserReducer from './UserSlice'; // You can use any name for 'UserReducer'. Because we didn't give any name in default export of Slice file.

const MyStore = configureStore({
  reducer: {
    user: UserReducer,
  },
});

export default MyStore;
