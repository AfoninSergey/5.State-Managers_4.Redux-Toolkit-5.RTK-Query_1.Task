// import { DATA_CONTACT, DATA_GROUP_CONTACT } from 'src/__data__';
import {
	ActionsType,
	CLEAR_FILTERS_ACTION_TYPE,
	FILTER_BY_GROUP_ACTION_TYPE,
	SEARCH_CONTACTS_ACTION_TYPE,
	SET_CONTACTS_ACTION_TYPE
} from '../actions';

const initialState = {
	allContacts: [
		{
			id: '',
			address: '',
			birthday: '',
			name: '',
			phone: '',
			photo: ''
		}
	],
	filteredContacts: [
		{
			id: '',
			address: '',
			birthday: '',
			name: '',
			phone: '',
			photo: ''
		}
	],
	groupContacts: [
		{
			id: '',
			name: '',
			description: '',
			photo: '',
			contactIds: ['']
		}
	]
};



export const contactsReducer = (state = initialState, action: ActionsType) => {
	switch (action.type) {
		case SET_CONTACTS_ACTION_TYPE:
			return {
				allContacts: action.payload.allContacts,
				filteredContacts: action.payload.allContacts,
				groupContacts: action.payload.groupContacts
			};
		case SEARCH_CONTACTS_ACTION_TYPE:
			const name = action.payload.name.toLowerCase();
			return {
				...state,
				filteredContacts: state.allContacts.filter((contact) =>
					contact.name.toLowerCase().includes(name)
				)
			};
		case FILTER_BY_GROUP_ACTION_TYPE:
			const groups = state.groupContacts.find(
				(group) => group.id === action.payload.groupId
			);
			if (!groups) return state;

			return {
				...state,
				filteredContacts: state.filteredContacts.filter((contact) =>
					groups.contactIds.includes(contact.id)
				)
			};

		case CLEAR_FILTERS_ACTION_TYPE:
			return {
				...state,
				filteredContacts: state.allContacts
			};

		default:
			return state;
	}
};
