import { LuLayoutDashboard } from "react-icons/lu";
import { FiUsers } from "react-icons/fi";
import { AiOutlineShop } from "react-icons/ai";
import { CgNotes } from "react-icons/cg";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { TbGraph } from "react-icons/tb";

export const SidebarList = [
    // {
    //     id: 1,
    //     name: 'Dashboard',
    //     path: '/dashboard',
    //     submenu: false,
    //      extra_paths_main: [],
    //     icon_val: LuLayoutDashboard,
    // },
    {
        id: 1,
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
        name: 'Internal Tasks',
        path: '/internal-tasks',
        extra_paths_main: ['/internal-task-details'],
        submenu: false,
        icon_val: CgNotes,
    },
    {
            id: 4,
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
            }
]