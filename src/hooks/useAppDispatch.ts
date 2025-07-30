import { useDispatch } from 'react-redux';
import { AnyAction } from 'redux';
import { ThunkDispatch } from 'redux-thunk';
import { RootState } from 'src/store';

export const useAppDispatch = useDispatch<
	ThunkDispatch<RootState, void, AnyAction>
>;
