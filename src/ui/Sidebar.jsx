import React from 'react'

import { RxCross2 } from "react-icons/rx";
import {Link, useLocation} from 'react-router-dom';
import {usePortfolioToggle} from "../context/PortfolioContext.jsx";

import logo from '../assets/icons/logo.svg';
import defaultUser from '../assets/images/default-user-image.svg';
import homeIcon from '../assets/icons/home.svg';
import homeActiveIcon from '../assets/icons/home-active.svg';
import peopleIcon from '../assets/icons/user.png';
import peopleActiveIcon from '../assets/icons/user-active.png';
import processEfficiencyIcon from '../assets/icons/process-efficiency.svg';
import processEfficiencyActiveIcon from '../assets/icons/process-efficiency-active.svg';
import productIcon from '../assets/icons/product.svg';
import productActiveIcon from '../assets/icons/product-active.svg';
import doubleIcon from '../assets/icons/double-arrow.svg';

const sidebarItems = [
    {
        name: 'Home',
        icon: homeIcon,
        link: '/home',
        activeIcon: homeActiveIcon
    },
    {
        name: 'People',
        icon: peopleIcon,
        link: '/people',
        activeIcon: peopleActiveIcon
    },
    {
        name: 'Process Efficiency',
        icon: processEfficiencyIcon,
        link: '/process-efficiency',
        activeIcon: processEfficiencyActiveIcon
    },
    {
        name: 'Product',
        icon: productIcon,
        link: '/product',
        activeIcon: productActiveIcon
    },
];

export default function Sidebar({open = false, onClose}) {
    const location = useLocation();
    const { portfolioToggle: toggle, setPortfolioToggle: setToggle } = usePortfolioToggle();

    return (
        <>
            {/* Overlay for mobile */}
            <div
                className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 lg:hidden ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            <div
                className={`fixed top-0 left-0 z-50 h-full w-64 shadow-sidebar lg:w-56 bg-white-smoke shadow-md transform transition-transform duration-300 flex flex-col justify-between
                ${open ? 'translate-x-0' : '-translate-x-full'}
                lg:static lg:translate-x-0 lg:flex lg:z-auto`}
            >
                {/* Mobile close button */}
                <button className='absolute end-4 top-4 p-1 lg:hidden' onClick={onClose} aria-label='Close sidebar'>
                    <RxCross2 size={22}/>
                </button>
                {/* Logo */}
                <div className='mb-5 flex items-center gap-2 border-b-[1px] border-black/20 px-5 py-5 lg:py-[15px]'>
                    <img src={logo} alt='Logo' className='w-18 lg:w-16'/>
                </div>
                {/* Navigation Items */}
                <nav className='flex-1 ps-4 lg:ps-3'>
                    <ul className='flex flex-col gap-4 lg:gap-6'>
                        {sidebarItems.map(item => {
                          const isActive = location.pathname === item.link || (item.link === '/home' && location.pathname === '/');
                            return (
                                <li key={item.name}>
                                    <Link to={item.link} onClick={() => {
                                        if (item.name !== 'Home') {
                                            setToggle(false);
                                            return;
                                        }
                                        setToggle(true);
                                    }}
                                       className={`flex items-center gap-3 ps-3 pe-4 py-2 rounded-ss-xl rounded-es-xl transition-colors text-sm md:text-base ${isActive ? 'bg-white font-medium text-dark-red' : 'hover:bg-white font-normal text-licorice'}`}>
                                        <img src={isActive ? item.activeIcon : item.icon} alt={item.name} className='w-5 h-5'/>
                                        {item.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                {/* User Profile */}
                <div className='flex items-center justify-between gap-3 p-4 border-t-[1px] border-black/20 '>
                    <div className='flex items-center gap-3'>
                        <img src={defaultUser} alt='User' className='w-10 rounded-md '/>
                        <div>
                            <p className='font-semibold text-licorice font-inter text-sm'>Username</p>
                            <p className='text-black/70 font-inter text-xs'>m@example.com</p>
                        </div>
                    </div>
                    <button className='focus:outline-none'>
                        <img src={doubleIcon} alt={'double arrow'} className='w-7'/>
                    </button>
                </div>
            </div>
        </>
    )
}
