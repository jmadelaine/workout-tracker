import {combineReducers} from 'redux';
import breadcrumbs from './breadcrumbsReducer';

const rootReducer = combineReducers({
    breadcrumbs: breadcrumbs
});

export default rootReducer;