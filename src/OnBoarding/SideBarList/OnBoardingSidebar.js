
import { MdOutlinePlaylistRemove } from "react-icons/md";
import { MdOutlinePlaylistAddCheck } from "react-icons/md";
import { CgNotes } from "react-icons/cg";

export const OnBoardingSidebar = [
    {
        id: 1,
        name: 'New Client Onboardings',
        path: '/new-client-onboardings',
        extra_paths_main: [],
        submenu: false,
        icon_val: MdOutlinePlaylistRemove,
    },
    {
        id: 2,
        name: 'Onboarded Clients',
        path: '/onboarded-clients',
        extra_paths_main: [],
        submenu: false,
        icon_val: MdOutlinePlaylistAddCheck,
    },
    {
        id: 4,
        name: 'Internal Tasks',
        path: '/internal-tasks',
        extra_paths_main: ['/internal-task-details'],
        submenu: false,
        icon_val: CgNotes,
    },
    
]