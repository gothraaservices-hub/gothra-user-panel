export interface CustomRoute {
    title: RouteTitleEnum;
    route: RouteEnum;
}

export enum RouteTitleEnum {
    MY_SALES = 'My Sales',
    INDIVIDUAL = 'Individual',
    GROUP = 'Group',
    PRE_SALES = 'Pre Sales',
    SETTINGS = 'Settings',
    APPLICATION = 'Application',
}

export enum RouteEnum {
    MY_SALES = 'my-sales',
    INDIVIDUAL = 'individual',
    GROUP = 'group',
    PRE_SALES = 'pre-sales',
    SETTINGS = 'group-settings',
    APPLICATION = 'application',
}

export const Breadcrumb: CustomRoute[] = [
    { title: RouteTitleEnum.MY_SALES, route: RouteEnum.MY_SALES },
    { title: RouteTitleEnum.INDIVIDUAL, route: RouteEnum.INDIVIDUAL },
    { title: RouteTitleEnum.GROUP, route: RouteEnum.GROUP },
    { title: RouteTitleEnum.PRE_SALES, route: RouteEnum.PRE_SALES },
    { title: RouteTitleEnum.SETTINGS, route: RouteEnum.SETTINGS },
    { title: RouteTitleEnum.APPLICATION, route: RouteEnum.APPLICATION },
];