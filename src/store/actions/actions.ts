import { ThunkAction } from 'redux-thunk';
import { ContactDto, GroupContactsDto } from 'src/types/dto';
import { RootState } from '../store';
import { AnyAction } from 'redux';

export const SET_CONTACTS_ACTION_TYPE = 'SET_CONTACTS_ACTION_TYPE';
export const SET_LOADING_ACTION_TYPE = 'SET_LOADING_ACTION_TYPE';
export const RESET_LOADING_ACTION_TYPE = 'RESET_LOADING_ACTION_TYPE';


interface SetContactsAction {
	type: typeof SET_CONTACTS_ACTION_TYPE;
	payload: {
		allContacts: ContactDto[];
		groupContacts: GroupContactsDto[];
	};
}

interface SetLoadingAction {
	type: typeof SET_LOADING_ACTION_TYPE;
}
interface ResetLoadingAction {
	type: typeof RESET_LOADING_ACTION_TYPE;
}


export const setLoadingAction = (): SetLoadingAction => ({
	type: SET_LOADING_ACTION_TYPE
});
export const resetLoadingAction = (): ResetLoadingAction => ({
	type: RESET_LOADING_ACTION_TYPE
});

const setContactsAction = (contacts: {
	allContacts: ContactDto[];
	groupContacts: GroupContactsDto[];
}): SetContactsAction => ({
	type: SET_CONTACTS_ACTION_TYPE,
	payload: contacts
});

export const setContactsAsyncAction = (): ThunkAction<void, RootState, void, AnyAction> => {
	
	return async (dispatch) => {
		dispatch(setLoadingAction());

		
		const [response1, response2] = await Promise.all([
			fetch('https://22f521cdeac381b2.mokky.dev/all-contacts'),
			fetch('https://22f521cdeac381b2.mokky.dev/group-contacts')
		]);
		
		if (response1.ok && response2.ok) {
			const allContacts = await response1.json();
			const groupContacts = await response2.json();

			dispatch(setContactsAction({ allContacts, groupContacts }));
		}

		dispatch(resetLoadingAction());
	};
};

