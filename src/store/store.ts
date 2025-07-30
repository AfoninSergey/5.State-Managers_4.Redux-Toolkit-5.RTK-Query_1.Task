import { combineReducers } from 'redux';
import { configureStore } from '@reduxjs/toolkit';
import thunkMiddlevare from 'redux-thunk';
import { appSlice, contactsSlice } from './reducers';

const reducer = combineReducers({
	contacts: contactsSlice.reducer,
	app: appSlice.reducer
});

export const store = configureStore(
	{
		reducer,
		middleware: [thunkMiddlevare]
	}	
);

export type RootState = ReturnType<typeof reducer>;
