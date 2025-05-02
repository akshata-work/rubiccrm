import { LuLayoutDashboard } from "react-icons/lu";
import { FiUsers } from "react-icons/fi";
import { AiOutlineShop } from "react-icons/ai";
import { CgNotes } from "react-icons/cg";
import { FiPieChart } from "react-icons/fi";
import { TbGraph } from "react-icons/tb";

export const CoordinatorSidebarList = [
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
            menu_name: 'Follow-ups',
            menu_path: '/follow-ups',
        }
        ]
    },
    {
            id: 4,
            name: 'Quotations',
            path: '/quotations',
            submenu: true,
            icon_val: TbGraph,
            sub_menu_arr: [
                {
                    id: 1,
                    menu_name: 'View Quotations',
                    menu_path: '/view-quotations',
                },
                {
                    id: 2,
                    menu_name: 'Renewals & Billing',
                    menu_path: '/renewal-and-billings',
                },
            ]
    },
    {
        id: 5,
        name: 'PMS',
        path: '',
        submenu: true,
        icon_val: FiPieChart,
        sub_menu_arr: [
            {
                id: 1,
                menu_name: 'Projects',
                menu_path: '/pms',
            },
            {
                id: 2,
                menu_name: 'Task',
                menu_path: '/task-list',
            },
            ]
    },
    {
        id: 6,
        name: 'Internal Tasks',
        path: '/internal-tasks',
        submenu: false,
        icon_val: CgNotes,
    }
]