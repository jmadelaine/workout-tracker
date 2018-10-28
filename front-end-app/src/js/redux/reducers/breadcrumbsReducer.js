const initialState = {
    breadcrumbs: []
};

function breadcrumbReducer(state = initialState, action) {
        switch (action.type) {
        case 'ADD_BREADCRUMB':
            return {
                ...state,
                breadcrumbs: [...state.breadcrumbs, action.breadcrumb]
            };

        case 'REMOVE_BREADCRUMB':
            return (state.breadcrumbs.length > 0) ? {
                ...state,
                breadcrumbs: [...state.breadcrumbs.slice(0, state.breadcrumbs.length - 1)]
            } : state;

        case 'SET_FIRST_BREADCRUMB':
            return {
                ...state,
                breadcrumbs: [action.breadcrumb]
            };

        default:
            return state;
    }
}

export default breadcrumbReducer;