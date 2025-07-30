import { applyMiddleware, combineReducers, createStore } from 'redux';
import thunkMiddlevare from 'redux-thunk';
import { appReducer, contactsReducer } from './reducers';

const reducer = combineReducers({
	contacts: contactsReducer,
	app: appReducer
});

export const store = createStore(
	reducer,
	undefined,
	applyMiddleware(thunkMiddlevare)
);

export type RootState = ReturnType<typeof reducer>;
