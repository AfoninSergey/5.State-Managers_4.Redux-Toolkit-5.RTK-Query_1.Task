import { AnyAction } from 'redux';
import {
	RESET_LOADING_ACTION_TYPE,
	SET_LOADING_ACTION_TYPE
} from '../actions';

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
