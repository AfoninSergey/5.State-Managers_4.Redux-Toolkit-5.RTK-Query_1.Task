import { DATA_CONTACT, DATA_GROUP_CONTACT } from 'src/__data__';
import { AnyAction, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SET_CONTACTS_ACTION_TYPE } from '../actions';
import { ContactDto, GroupContactsDto } from 'src/types/dto';

// const initialState = {
// 	allContacts: [
// 		{
// 			id: '',
// 			address: '',
// 			birthday: '',
// 			name: '',
// 			phone: '',
// 			photo: ''
// 		}
// 	],
// 	filteredContacts: [
// 		{
// 			id: '',
// 			address: '',
// 			birthday: '',
// 			name: '',
// 			phone: '',
// 			photo: ''
// 		}
// 	],
// 	groupContacts: [
// 		{
// 			id: '',
// 			name: '',
// 			description: '',
// 			photo: '',
// 			contactIds: ['']
// 		}
// 	]
// };

const initialState = {
	allContacts: DATA_CONTACT,
	filteredContacts: DATA_CONTACT,
	groupContacts: DATA_GROUP_CONTACT
};

export const contactsReducer = (state = initialState, action: AnyAction) => {
	switch (action.type) {
		case SET_CONTACTS_ACTION_TYPE:
			return {
				allContacts: action.payload.allContacts,
				filteredContacts: action.payload.allContacts,
				groupContacts: action.payload.groupContacts
			};
		default:
			return state;
	}
};

export const contactsSlice = createSlice({
	name: 'contacts',
	initialState,
	reducers: {
		searchContacts(state, action: PayloadAction<ContactDto['name']>) {
			const name = action.payload.toLowerCase();

			state.filteredContacts = state.allContacts.filter((contact) =>
				contact.name.toLocaleLowerCase().includes(name)
			);
		},

		filterByGroup(state, action: PayloadAction<GroupContactsDto['id']>) {
			const groups = state.groupContacts.find(
				(group) => group.id === action.payload
			);

			if (groups) {
				state.filteredContacts = state.filteredContacts.filter((contact) =>
					groups.contactIds.includes(contact.id)
				);
			}
		},

		clearFilters(state) {
			state.filteredContacts = state.allContacts;
		}
	}
});

export const { clearFilters, filterByGroup, searchContacts } = contactsSlice.actions;
