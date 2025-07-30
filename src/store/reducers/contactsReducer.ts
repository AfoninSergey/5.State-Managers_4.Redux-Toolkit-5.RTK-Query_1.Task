import {
	AnyAction,
	createAsyncThunk,
	createSlice,
	PayloadAction
} from '@reduxjs/toolkit';
import { SET_CONTACTS_ACTION_TYPE } from '../actions';
import { ContactDto, GroupContactsDto } from 'src/types/dto';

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
	},
	extraReducers: (builder) => {
		builder.addCase(setContactsThunk.fulfilled, (state, action) => {			
			state.allContacts = action.payload.allContacts;
			state.filteredContacts = action.payload.allContacts;
			state.groupContacts = action.payload.groupContacts;
		});
	}
});

export const setContactsThunk = createAsyncThunk('setContacts', async () => {
	const [response1, response2] = await Promise.all([
		fetch('https://22f521cdeac381b2.mokky.dev/all-contacts'),
		fetch('https://22f521cdeac381b2.mokky.dev/group-contacts')
	]);

	if (!response1.ok || !response2.ok) {
		throw new Error('Проблемы с сервером... Перезагрузите страницу');
	}

	const allContacts: ContactDto[] = await response1.json();
	const groupContacts: GroupContactsDto[] = await response2.json();

	return { allContacts, groupContacts };
});

export const { clearFilters, filterByGroup, searchContacts } = contactsSlice.actions;
