import { BREADCRUMBS } from '../actionTypes'

const initialState = {
    breadcrumbs: [],
}

function breadcrumbsReducer(state = initialState, action) {
    switch (action.type) {
        case BREADCRUMBS.ADD:
            return {
                ...state,
                breadcrumbs: [...state.breadcrumbs, action.breadcrumb],
            }

        case BREADCRUMBS.REMOVE:
            return state.breadcrumbs.length > 0
                ? {
                      ...state,
                      breadcrumbs: [
                          ...state.breadcrumbs.slice(
                              0,
                              state.breadcrumbs.length - 1
                          ),
                      ],
                  }
                : state

        case BREADCRUMBS.SET_FIRST:
            return {
                ...state,
                breadcrumbs: [action.breadcrumb],
            }

        default:
            return state
    }
}

export default breadcrumbsReducer
