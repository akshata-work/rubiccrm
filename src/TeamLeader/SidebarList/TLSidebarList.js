
import { CgNotes } from "react-icons/cg";
import { FiPieChart } from "react-icons/fi";
import { MdAddChart } from "react-icons/md";

export const TLSidebarList = [
   
    {
        id: 1,
        name: 'Projects',
        path: '/pms',
        submenu: false,
        icon_val: FiPieChart,
    },
    {
        id: 2,
        name: 'Add Projects',
        path: '/add-pms',
        submenu: false,
        icon_val: MdAddChart,
    },
    {
        id: 3,
        name: 'Task',
        path: '/task-list',
        submenu: false,
        icon_val: CgNotes,
    },
]