import { AnyAction } from 'redux';
import {
	RESET_LOADING_ACTION_TYPE,
	SET_LOADING_ACTION_TYPE
} from '../actions';
import { createSlice } from '@reduxjs/toolkit';
import { setContactsThunk } from './contactsReducer';

const initialState = {
	loading: false
};

export const appReducer = (state = initialState, action: AnyAction) => {
	switch (action.type) {
		case SET_LOADING_ACTION_TYPE:
			return { loading: true };
		case RESET_LOADING_ACTION_TYPE:
			return initialState;
		default:
			return state;
	}
};

export const appSlice = createSlice({
	name: 'order',
	initialState,
	reducers: {},
	extraReducers(builder) {
		builder.addMatcher(
			setContactsThunk.pending.match,
			() => ({ loading: true })
		)
		builder.addMatcher(
			setContactsThunk.fulfilled.match,
			() => initialState
		)
		builder.addMatcher(
			setContactsThunk.rejected.match,
			() => initialState
		)
	},
})
