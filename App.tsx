import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import {Provider} from 'react-redux';
import MyStore from './src/redux/MyStore';

const App = () => {
  return (
    <Provider store={MyStore}>
      <AppNavigator />
    </Provider>
  );
};

export default App;

// https://www.youtube.com/watch?v=dqlnbglFPpU

/* 
   Refer: https://www.youtube.com/watch?v=2HvT2qZKO48
   Pakages : 
   1. https://reactnavigation.org/docs/getting-started/
   2. https://reactnavigation.org/docs/stack-navigator
   3. https://redux-toolkit.js.org/introduction/getting-started
*/
