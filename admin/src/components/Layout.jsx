import { NavLink, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

import {MdDashboard, MdSchool, MdPeople, MdStar, MdContacts, MdImage, MdLogout, MdAssignment, MdAdminPanelSettings  } from 'react-icons/md'


const Layout = () => {

    const {logout} = useAuthStore()

    const links = [
        {to: '/', icon: <MdDashboard size={20}/>, label: "Dashboard"},
        {to: '/courses', icon: <MdSchool size={20}/>, label: "Courses"},
        {to: '/teachers', icon: <MdPeople size={20}/>, label: "Teachers"},
        {to: '/reviews', icon: <MdStar size={20}/>, label: "Reviews"},
        {to: '/hero', icon: <MdImage size={20}/>, label: "Hero"},
        {to: '/contacts', icon: <MdContacts size={20}/>, label: "Contacts"},
        {to: '/enrollments', icon: <MdAssignment size={20}/>, label: "Enrollmentss"},
        { to: '/users', icon: <MdAdminPanelSettings size={20}/>, label: "Users" },

    ]


    return (
        <div className="flex min-h-screen">
            <aside className="w-64 bg-gray-900 text-white p-4 flex flex-col">
                <h2 className="text-xl font-bold mb-8 text-center">
                    Admin Panel
                </h2>

                <nav className="flex flex-col gap-2 flex-1">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.to ==="/"}
                            className={({isActive}) => 
                            `flex items-center  gap-3 px-4 py-2 rounded ${
                                isActive ? "bg-blue-600" : "hover:bg-gray-700"
                                }`
                            }

                            >
                                {link.icon}
                                {link.label}
                        
                        </NavLink>
                    ))}
                </nav>


                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-2 rounded hover:bg-red-600 mt-4"
                >
                    <MdLogout size={20} />
                    Logout
                </button>
            </aside>

            <main className="flex-1 bg-gray-100 p-6">
                <Outlet />
            </main>
        </div>
    )

}


export default Layout;