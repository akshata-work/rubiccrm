import { LuLayoutDashboard } from "react-icons/lu";
import { FiUsers } from "react-icons/fi";
import { AiOutlineShop } from "react-icons/ai";
import { CgNotes } from "react-icons/cg";

export const SidebarList = [
    {
        id: 1,
        name: 'Dashboard',
        path: '/dashboard',
        submenu: false,
        icon_val: LuLayoutDashboard,
    },
    {
        id: 2,
        name: 'CRM',
        path: '',
        submenu: true,
        icon_val: FiUsers,
        sub_menu_arr: [
        {
            id: 1,
            menu_name: 'View All Clients',
            menu_path: '/view-clients',
        },
        {
            id: 2,
            menu_name: 'Add Client',
            menu_path: '/add-client',
        },
        {
            id: 3,
            menu_name: 'Services',
            menu_path: '/services',
        },
        {
            id: 4,
            menu_name: 'Upcoming Terminations',
            menu_path: '/upcoming-terminations',
        },
        {
            id: 5,
            menu_name: 'Terminated Services',
            menu_path: '/terminated-services',
        }
        ]
    },
    {
        id: 3,
        name: 'Leads',
        path: '',
        submenu: true,
        icon_val: AiOutlineShop,
        sub_menu_arr: [
        {
            id: 1,
            menu_name: 'Overview',
            menu_path: '/overview-leads',
        },
        {
            id: 2,
            menu_name: 'View Leads',
            menu_path: '/view-leads',
        },
        {
            id: 3,
            menu_name: 'Add Lead',
            menu_path: '/add-lead'
        },
        {
            id: 4,
            menu_name: 'Follow-ups',
            menu_path: '/follow-ups',
        }
        ]
    },
    {
        id: 7,
        name: 'Internal Tasks',
        path: '/internal-tasks',
        submenu: false,
        icon_val: CgNotes,
    }
]