
import { CgNotes } from "react-icons/cg";
import { FiPieChart } from "react-icons/fi";
import { MdAddChart } from "react-icons/md";
import { GrNotes } from "react-icons/gr";

export const TMSidebarList = [
   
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
        name: 'Task',
        path: '/task-list',
        submenu: false,
        extra_paths_main: [],
        icon_val: CgNotes,
    },
    {
        id: 3,
        name: 'Internal Tasks',
        path: '/internal-tasks',
        extra_paths_main: ['/internal-task-details'],
        submenu: false,
        icon_val: GrNotes,
    },
]