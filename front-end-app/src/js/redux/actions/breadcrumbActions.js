import { BREADCRUMBS } from '../actionTypes';

export function addBreadcrumb(breadcrumb) {
    return {
        type: BREADCRUMBS.ADD,
        breadcrumb: breadcrumb
    };
};

export function removeBreadcrumb() {
    return {
        type: BREADCRUMBS.REMOVE
    };
};

export function setFirstBreadcrumb(breadcrumb) {
    return {
        type: BREADCRUMBS.SET_FIRST,
        breadcrumb: breadcrumb
    };
}