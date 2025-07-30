import { useDispatch } from 'react-redux';
import { ThunkDispatch } from 'redux-thunk';
import { RootState } from 'src/redux';
import { ActionsType } from 'src/redux/actions';

export const useAppDispatch = useDispatch<
	ThunkDispatch<RootState, void, ActionsType>
>;
