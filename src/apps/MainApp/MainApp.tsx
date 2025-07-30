import { useEffect } from 'react';
import './MainApp.scss';
import { ThemeProvider } from 'react-bootstrap';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from 'src/components/Layout';
import {
	ContactListPage,
	GroupPage,
	ContactPage,
	FavoritListPage,
	GroupListPage
} from 'src/pages';
import { useAppDispatch, useAppSelector } from 'src/hooks';
import { setContactsAsyncAction } from 'src/redux/actions';
import { Spinner } from 'src/components/Spinner';
import { selectIsLoading } from 'src/redux/selectors';

export const MainApp = () => {
	const dispatch = useAppDispatch();
	const isLoading = useAppSelector(selectIsLoading);

	useEffect(() => {
		console.log('TESTUS')
		dispatch(setContactsAsyncAction());
	}, [dispatch]);

	if (isLoading) return <Spinner />;

	return (
		<ThemeProvider
			breakpoints={['xxxl', 'xxl', 'xl', 'lg', 'md', 'sm', 'xs', 'xxs']}
			minBreakpoint="xxs"
		>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Layout />}>
						<Route index element={<ContactListPage />} />
						<Route path="contact">
							<Route index element={<ContactListPage />} />
							<Route path=":contactId" element={<ContactPage />} />
						</Route>
						<Route path="groups">
							<Route index element={<GroupListPage />} />
							<Route path=":groupId" element={<GroupPage />} />
						</Route>
						<Route path="favorit" element={<FavoritListPage />} />
					</Route>
				</Routes>
			</BrowserRouter>
		</ThemeProvider>
	);
};
