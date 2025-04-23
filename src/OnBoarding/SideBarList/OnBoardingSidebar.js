
import { MdOutlinePlaylistRemove } from "react-icons/md";
import { MdOutlinePlaylistAddCheck } from "react-icons/md";

export const OnBoardingSidebar = [
    {
        id: 1,
        name: 'New Client Onboardings',
        path: '/new-client-onboardings',
        submenu: false,
        icon_val: MdOutlinePlaylistRemove,
    },
    {
        id: 2,
        name: 'Onboarded Clients',
        path: '/onboarded-clients',
        submenu: false,
        icon_val: MdOutlinePlaylistAddCheck,
    },
    
]