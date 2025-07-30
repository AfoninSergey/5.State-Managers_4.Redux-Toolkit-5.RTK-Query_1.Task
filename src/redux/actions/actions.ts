import { ThunkAction } from 'redux-thunk';
import { ContactDto, GroupContactsDto } from 'src/types/dto';
import { RootState } from '../store';

export const SEARCH_CONTACTS_ACTION_TYPE = 'SEARCH_CONTACTS_ACTION_TYPE';
export const FILTER_BY_GROUP_ACTION_TYPE = 'FILTER_BY_GROUP_ACTION_TYPE';
export const CLEAR_FILTERS_ACTION_TYPE = 'CLEAR_FILTERS_ACTION_TYPE';
export const SET_CONTACTS_ACTION_TYPE = 'SET_CONTACTS_ACTION_TYPE';
export const SET_LOADING_ACTION_TYPE = 'SET_LOADING_ACTION_TYPE';
export const RESET_LOADING_ACTION_TYPE = 'RESET_LOADING_ACTION_TYPE';

interface SearchContactsAction {
	type: typeof SEARCH_CONTACTS_ACTION_TYPE;
	payload: { name: ContactDto['name'] };
}
interface FilterByGroupAction {
	type: typeof FILTER_BY_GROUP_ACTION_TYPE;
	payload: { groupId: GroupContactsDto['id'] };
}
interface ClearFiltersAction {
	type: typeof CLEAR_FILTERS_ACTION_TYPE;
}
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

export const searchContactsAction = (name: string): SearchContactsAction => ({
	type: SEARCH_CONTACTS_ACTION_TYPE,
	payload: { name }
});

export const filterByGroupAction = (groupId: string): FilterByGroupAction => ({
	type: FILTER_BY_GROUP_ACTION_TYPE,
	payload: { groupId }
});

export const clearFiltersAction = (): ClearFiltersAction => ({
	type: CLEAR_FILTERS_ACTION_TYPE
});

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

export const setContactsAsyncAction = (): ThunkAction<void, RootState, void, ActionsType> => {
	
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

export type ActionsType =
	| SearchContactsAction
	| FilterByGroupAction
	| ClearFiltersAction
	| SetContactsAction
	| SetLoadingAction
	| ResetLoadingAction;
