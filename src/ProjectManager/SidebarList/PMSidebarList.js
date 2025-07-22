
import { CgNotes } from "react-icons/cg";
import { FiPieChart } from "react-icons/fi";
import { MdAddChart } from "react-icons/md";
import { MdOutlinePlaylistAddCheck } from "react-icons/md";
import { GrNotes } from "react-icons/gr";

export const PMSidebarList = [
   
    {
        id: 1,
        name: 'Projects',
        path: '/pms',
        submenu: false,
        extra_paths_main: ['/project-details','/pms-task-details'],
        icon_val: FiPieChart,
    },
    {
        id: 2,
        name: 'Add Projects',
        path: '/add-pms',
        submenu: false,
        extra_paths_main: [],
        icon_val: MdAddChart,
    },
    {
        id: 3,
        name: 'Task',
        path: '/task-list',
        submenu: false,
        extra_paths_main: [],
        icon_val: CgNotes,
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
                menu_name: 'Onboarded Clients',
                menu_path: '/onboarded-clients',
                extra_paths: ['/cilent-details'] // Add related paths here
            },
            ]
    },
    {
        id: 5,
        name: 'Internal Tasks',
        path: '/internal-tasks',
        extra_paths_main: ['/internal-task-details'],
        submenu: false,
        icon_val: GrNotes,
    },
]