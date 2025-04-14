import { MdOutlineDashboardCustomize } from "react-icons/md";
import { RiSettingsLine } from "react-icons/ri";
import { RiDatabase2Line } from "react-icons/ri";
import { LuUsers } from "react-icons/lu";
import { GrAttachment } from "react-icons/gr";

export const SASettingList = [
    {
        id: 1,
        name: 'Departments',
        path: '/departments',
        submenu: false,
        icon_val: MdOutlineDashboardCustomize,
    },
    {
        id: 2,
        name: 'Services',
        path: '/services',
        submenu: false,
        icon_val: RiSettingsLine,
    },
    {
        id: 3,
        name: 'Servers',
        path: '',
        submenu: true,
        icon_val: RiDatabase2Line,
        sub_menu_arr: [
        {
            id: 1,
            menu_name: 'Servers',
            menu_path: '/servers',
        },
        {
            id: 2,
            menu_name: 'Packages',
            menu_path: '/packages',
        }
        ]
    },
    {
        id: 4,
        name: 'Users',
        path: '/users',
        submenu: false,
        icon_val: LuUsers,
    },
    // {
    //     id: 5,
    //     name: 'Sources',
    //     path: '/sources',
    //     submenu: false,
    //     icon_val: GrAttachment,
    // },
]