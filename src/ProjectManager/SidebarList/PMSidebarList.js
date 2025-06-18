
import { CgNotes } from "react-icons/cg";
import { FiPieChart } from "react-icons/fi";
import { MdAddChart } from "react-icons/md";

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
        id: 2,
        name: 'Task',
        path: '/task-list',
        submenu: false,
        extra_paths_main: [],
        icon_val: CgNotes,
    },
]