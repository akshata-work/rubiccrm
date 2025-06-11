import { LuLayoutDashboard } from "react-icons/lu";
import { FiUsers } from "react-icons/fi";
import { AiOutlineShop } from "react-icons/ai";
import { TbGraph } from "react-icons/tb";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { FiPieChart } from "react-icons/fi";
import { CgNotes } from "react-icons/cg";
import { RiDatabase2Line } from "react-icons/ri";
import { LuUsers } from "react-icons/lu";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { RiSettings5Line } from "react-icons/ri";
import { FaRegUser } from "react-icons/fa";

export const SAMainMenuList = [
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
        name: 'Proforma',
        path: '/view-proforma',
        submenu: false,
        icon_val: LiaFileInvoiceSolid,
    },
    {
        id: 6,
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
                menu_name: 'Add Projects',
                menu_path: '/add-pms',
            },
            {
                id: 3,
                menu_name: 'Task',
                menu_path: '/task-list',
            },
            ]
    },
    {
        id: 7,
        name: 'Internal Tasks',
        path: '/internal-tasks',
        submenu: false,
        icon_val: CgNotes,
    },
    {
        id: 8,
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
        id: 9,
        name: 'Users',
        path: '/users',
        submenu: false,
        icon_val: FaRegUser,
    },
    {
        id: 10,
        name: 'General',
        path: '',
        submenu: true,
        icon_val: RiSettings5Line,
        sub_menu_arr: [
        {
            id: 1,
            menu_name: 'Departments',
            menu_path: '/master-departments',
        },
        {
            id: 2,
            menu_name: 'Services',
            menu_path: '/master-services',
        },
        {
            id: 3,
            menu_name: 'Industries',
            menu_path: '/master-industries',
        },
        {
            id: 4,
            menu_name: 'Task Template',
            menu_path: '/task-template',
        }
        ]
    },
    {
        id: 11,
        name: 'Reports',
        path: '',
        submenu: true,
        icon_val: HiOutlineDocumentReport,
        sub_menu_arr: [
        {
            id: 1,
            menu_name: 'Sales Report',
            menu_path: '/sales-report-form',
        },
        {
            id: 2,
            menu_name: 'Active Clientele Report',
            menu_path: '/active-clientele-report-form',
        },
        {
            id: 3,
            menu_name: 'Team Report',
            menu_path: '/team-report-form',
        },
        {
            id: 4,
            menu_name: 'Terminations Report',
            menu_path: '/terminations-report',
        },
        {
            id: 5,
            menu_name: 'Server Report',
            menu_path: '/server-report',
        },
        {
            id: 6,
            menu_name: 'Renewal Report',
            menu_path: '/renewal-report',
        }
        ]
    },
]