export interface LeftNavigation {
    label: string;
    path: string;
    icon: string;
    permission: string;
    secondary: Omit<LeftNavigation, 'secondary' | 'icon'>[]
}