import { LeftNavigation } from "../modules/shared/models/LeftNavigation";

export const LEFT_NAVIGATION: LeftNavigation[] = [
    {
        label: 'Dashboard',
        icon: '/assets/icons/icon-dashboard.svg',
        path: '/dashboard',
        permission: '',
        secondary: []
    },
    {
        label: 'My Sales',
        icon: '/assets/icons/icon-my-sales.svg',
        path: '/my-sales/individual/true',
        permission: '',
        secondary: [
            {
                label: 'Individual',
                path: '/my-sales/individual/true',
                permission: '',
            },
            {
                label: 'Group',
                path: '/my-sales/group',
                permission: '',
            },
            {
                label: 'Pre Sales',
                path: '/my-sales/pre-sales',
                permission: '',
            },
        ]
    },
    {
        label: 'My Earnings',
        icon: '/assets/icons/icon-my-earnings.svg',
        path: '/my-earnings',
        permission: '',
        secondary: []
    },
    {
        label: 'My Ads',
        icon: '/assets/icons/icon-my-ads.svg',
        path: '/my-ads',
        permission: '',
        secondary: []
    },
    {
        label: 'Invest',
        icon: '/assets/icons/icon-invest.svg',
        path: '/my-earnings',
        permission: '',
        secondary: []
    },
    {
        label: 'Reports',
        icon: '/assets/icons/icon-reports.svg',
        path: '/reports',
        permission: '',
        secondary: []
    },
    {
        label: 'Settings',
        icon: '/assets/icons/icon-settings.svg',
        path: '/settings',
        permission: '',
        secondary: []
    },
]