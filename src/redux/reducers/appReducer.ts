import {
	ActionsType,
	RESET_LOADING_ACTION_TYPE,
	SET_LOADING_ACTION_TYPE
} from '../actions';

const initialState = {
	loading: false
};

export const appReducer = (state = initialState, action: ActionsType) => {
	switch (action.type) {
		case SET_LOADING_ACTION_TYPE:
			return { loading: true };
		case RESET_LOADING_ACTION_TYPE:
			return initialState;
		default:
			return state;
	}
};
