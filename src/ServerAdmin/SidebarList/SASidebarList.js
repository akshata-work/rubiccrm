
import { FiUsers } from "react-icons/fi";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { TbGraph } from "react-icons/tb";
import { RiDatabase2Line } from "react-icons/ri";

export const SASidebarList = [
    
    {
        id: 1,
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
        }
        ]
    },
    {
            id: 2,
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
                id: 3,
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
                    id: 4,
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
]