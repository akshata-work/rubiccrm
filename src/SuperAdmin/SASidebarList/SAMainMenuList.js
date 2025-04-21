import { LuLayoutDashboard } from "react-icons/lu";
import { FiUsers } from "react-icons/fi";
import { AiOutlineShop } from "react-icons/ai";
import { TbGraph } from "react-icons/tb";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { FiPieChart } from "react-icons/fi";
import { CgNotes } from "react-icons/cg";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { RiDatabase2Line } from "react-icons/ri";
import { LuUsers } from "react-icons/lu";
import { TbNotes } from "react-icons/tb";
import { LiaIndustrySolid } from "react-icons/lia";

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
        path: '/pms',
        submenu: false,
        icon_val: FiPieChart,
    },
    {
        id: 7,
        name: 'Tasks',
        path: '/tasks',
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
        icon_val: LuUsers,
    },
    {
        id: 10,
        name: 'Departments',
        path: '/master-departments',
        submenu: false,
        icon_val: MdOutlineDashboardCustomize,
    },
    {
        id: 11,
        name: 'Services',
        path: '/master-services',
        submenu: false,
        icon_val: TbNotes,
    },
    {
        id: 12,
        name: 'Industries',
        path: '/master-industries',
        submenu: false,
        icon_val: LiaIndustrySolid,
    }
]