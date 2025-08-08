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
import { MdOutlinePlaylistAddCheck } from "react-icons/md";

export const SAMainMenuList = [
    {
        id: 1,
        name: 'Dashboard',
        path: '/dashboard',
        submenu: false,
        extra_paths_main: [],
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
            extra_paths: ['/cilent-details', '/edit-client'] // Add related paths here
        },
        {
            id: 2,
            menu_name: 'Add Client',
            menu_path: '/add-client',
            extra_paths: [] // Add related paths here
        },
        {
            id: 3,
            menu_name: 'Services',
            menu_path: '/services',
            extra_paths: [] // Add related paths here
        },
        {
            id: 4,
            menu_name: 'Renewals & Billing',
            menu_path: '/renewal-and-billings',
            extra_paths: [] // Add related paths here
        },
        {
            id: 5,
            menu_name: 'Upcoming Terminations',
            menu_path: '/upcoming-terminations',
            extra_paths: [] // Add related paths here
        },
        {
            id: 6,
            menu_name: 'Terminated Services',
            menu_path: '/terminated-services',
            extra_paths: [] // Add related paths here
        },
        {
            id: 7,
            menu_name: 'Revenue',
            menu_path: '/revenue',
            extra_paths: [] // Add related paths here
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
            extra_paths: [] // Add related paths here
        },
        {
            id: 2,
            menu_name: 'View Leads',
            menu_path: '/view-leads',
            extra_paths: ['/lead-details','/edit-lead'] // Add related paths here
        },
        {
            id: 3,
            menu_name: 'Add Lead',
            menu_path: '/add-lead',
            extra_paths: [] // Add related paths here
        },
        // {
        //     id: 4,
        //     menu_name: 'Follow-ups',
        //     menu_path: '/follow-ups',
        //     extra_paths: [] // Add related paths here
        // }
        ]
    },
     {
        id: 4,
        name: 'Onboarding',
        path: '',
        submenu: true,
        icon_val: MdOutlinePlaylistAddCheck,
        sub_menu_arr: [
        {
            id: 1,
            menu_name: 'New Client Onboardings',
            menu_path: '/new-client-onboardings',
            extra_paths: [] // Add related paths here
        },
        {
            id: 2,
            menu_name: 'Onboarded Clients',
            menu_path: '/onboarded-clients',
            extra_paths: [] // Add related paths here
        },
        ]
    },
    {
        id: 5,
        name: 'Quotations',
        path: '/quotations',
        submenu: true,
        icon_val: TbGraph,
        sub_menu_arr: [
            {
                id: 1,
                menu_name: 'View Quotations',
                menu_path: '/view-quotations',
                extra_paths: ['/quotation-details','/edit-quotation'] // Add related paths here
            },
            {
                id: 1,
                menu_name: 'Create Quotations',
                menu_path: '/create-quotation',
                extra_paths: [] // Add related paths here
            }
        ]
    },
    {
        id: 6,
        name: 'Proforma',
        path: '/view-proforma',
        submenu: true,
        icon_val: LiaFileInvoiceSolid,
        sub_menu_arr: [
            {
                id: 1,
                menu_name: 'View Proforma',
                menu_path: '/view-proforma',
                extra_paths: ['/proforma-details','/edit-proforma'] // Add related paths here
            },
            {
                id: 1,
                menu_name: 'Create Proforma',
                menu_path: '/create-proforma',
                extra_paths: [] // Add related paths here
            }
        ]
    },
    {
        id: 7,
        name: 'PMS',
        path: '',
        submenu: true,
        icon_val: FiPieChart,
        sub_menu_arr: [
            {
                id: 1,
                menu_name: 'Projects',
                menu_path: '/pms',
                extra_paths: ['/project-details'] // Add related paths here
            },
            {
                id: 2,
                menu_name: 'Add Projects',
                menu_path: '/add-pms',
                extra_paths: [] // Add related paths here
            },
            {
                id: 3,
                menu_name: 'Task',
                menu_path: '/task-list',
                extra_paths: ['/pms-task-details',] // Add related paths here
            },
            ]
    },
    {
        id: 8,
        name: 'Internal Tasks',
        path: '/internal-tasks',
        extra_paths_main: ['/internal-task-details'],
        submenu: false,
        icon_val: CgNotes,
    },
    {
        id: 9,
        name: 'Servers',
        path: '',
        submenu: true,
        icon_val: RiDatabase2Line,
        sub_menu_arr: [
        {
            id: 1,
            menu_name: 'Servers',
            menu_path: '/servers',
            extra_paths: ['/server-details',] // Add related paths here
        },
        {
            id: 2,
            menu_name: 'Packages',
            menu_path: '/packages',
             extra_paths: [] // Add related paths here
        }
        ]
    },
    {
        id: 10,
        name: 'Users',
        path: '/users',
        submenu: false,
         extra_paths_main: [],
        icon_val: FaRegUser,
    },
    {
        id: 11,
        name: 'General',
        path: '',
        submenu: true,
        icon_val: RiSettings5Line,
        sub_menu_arr: [
        {
            id: 1,
            menu_name: 'Departments',
            menu_path: '/master-departments',
             extra_paths: [] // Add related paths here
        },
        {
            id: 2,
            menu_name: 'Services',
            menu_path: '/master-services',
             extra_paths: [] // Add related paths here
        },
        {
            id: 3,
            menu_name: 'Industries',
            menu_path: '/master-industries',
             extra_paths: [] // Add related paths here
        },
        {
            id: 4,
            menu_name: 'Task Template',
            menu_path: '/task-template',
             extra_paths: [] // Add related paths here
        },
        {
            id: 5,
            menu_name: 'Country',
            menu_path: '/country',
             extra_paths: [] // Add related paths here
        },
        {
            id: 6,
            menu_name: 'State',
            menu_path: '/states',
             extra_paths: [] // Add related paths here
        },
        {
            id: 7,
            menu_name: 'Designation',
            menu_path: '/designation',
             extra_paths: [] // Add related paths here
        },
        {
            id: 8,
            menu_name: 'Sources',
            menu_path: '/sources',
             extra_paths: [] // Add related paths here
        }
        ]
    },
    {
        id: 12,
        name: 'Reports',
        path: '',
        submenu: true,
        icon_val: HiOutlineDocumentReport,
        sub_menu_arr: [
        {
            id: 1,
            menu_name: 'Sales Report',
            menu_path: '/sales-report-form',
            extra_paths: ['/sales-report-result',] // Add related paths here
        },
        {
            id: 2,
            menu_name: 'Active Clientele Report',
            menu_path: '/active-clientele-report-form',
            extra_paths: ['/active-clientele-report-result',] // Add related paths here
        },
        {
            id: 3,
            menu_name: 'Team Report',
            menu_path: '/team-report-form',
            extra_paths: ['/team-report-result',] // Add related paths here
        },
        {
            id: 4,
            menu_name: 'Terminations Report',
            menu_path: '/terminations-report',
            extra_paths: [] // Add related paths here
        },
        {
            id: 5,
            menu_name: 'Server Report',
            menu_path: '/server-report',
            extra_paths: [] // Add related paths here
        },
        {
            id: 6,
            menu_name: 'Renewal Report',
            menu_path: '/renewal-report',
            extra_paths: [] // Add related paths here
        }
        ]
    },
]