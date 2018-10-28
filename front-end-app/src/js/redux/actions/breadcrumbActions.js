function breadcrumbActions() { }

breadcrumbActions.addBreadcrumb = (breadcrumb) => {
    return {
        type: 'ADD_BREADCRUMB',
        breadcrumb: breadcrumb
    };
};

breadcrumbActions.removeBreadcrumb = () => {
    return {
        type: 'REMOVE_BREADCRUMB'
    };
};

breadcrumbActions.setFirstBreadcrumb = (breadcrumb) => {
    return {
        type: 'SET_FIRST_BREADCRUMB',
        breadcrumb: breadcrumb
    };
};

export default breadcrumbActions;

