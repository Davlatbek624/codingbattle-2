import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LuMenu } from 'react-icons/lu';
import { NavLink } from 'react-router-dom';
import Flag from 'react-world-flags';

export default function Navbar() {
    const { t, i18n } = useTranslation();

    const changeLanguage = (e) => {
        i18n.changeLanguage(e.target.value);
    };
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    return (
        <><hr className='mb-20' />
            <nav className='py-6 bg-[#109BE9] fixed z-50 top-0 left-0 w-full shadow '>
                <div className="container max-w-7xl  flex items-center justify-between px-5 mx-auto">
                    <div className="flex gap-7.5 items-center justify-center">
                        <NavLink to="/" className={({ isActive }) => `${isActive ? "text-red-600  " : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[]:hidden text-gray-50 text-[18px]`}>Home</NavLink>
                        <NavLink to="/Business" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[250px]:hidden text-gray-50 text-[18px]`}>Business</NavLink>
                        <NavLink to="/Entertainment" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[400px]:hidden text-gray-50 text-[18px]`}>Entertainment</NavLink>
                        <NavLink to="/General" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[450px]:hidden text-gray-50 text-[18px]`}>General</NavLink>
                        <NavLink to="/Health" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[550px]:hidden text-gray-50 text-[18px]`}>Health</NavLink>
                        <NavLink to="/Science" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[650px]:hidden text-gray-50 text-[18px]`}>Science</NavLink>
                        <NavLink to="/Sports" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[720px]:hidden text-gray-50 text-[18px]`}>Sports</NavLink>
                        <NavLink to="/Technology" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[800px]:hidden text-gray-50 text-[18px]`}>Technology</NavLink>
                    </div>
                    <div className="relative">
                        <select
                            onChange={changeLanguage}
                            defaultValue={i18n.language}
                            className="appearance-none bg-white/10 hover:bg-white/20 text-white text-sm font-semibold py-2 px-5 pr-10 rounded-xl cursor-pointer outline-none border border-white/30 backdrop-blur-sm transition-all duration-300"
                        >
                            <option value="en" className="">   <span className='text-gray-900 bg-white'>{t("english")}</span> </option>
                            <option value="ru" className="">   <span className='text-gray-900 bg-white'>{t("russian")}</span> </option>
                            <option value="uz" className="">   <span className='text-gray-900 bg-white'>{t("uzbek")}</span> </option>
                        </select>

                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white/70">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    <button
                        onClick={() => setMobileMenuOpen(true)}
                        className="text-white text-3xl md:hidden"
                    >
                        <LuMenu />
                    </button>

                    {mobileMenuOpen && (
                        <>
                            <div
                                className="fixed inset-0 bg-black/70 z-40"
                                onClick={() => setMobileMenuOpen(false)}
                            ></div>

                            <div className="fixed left-0 top-0 h-full w-64 bg-blue-400 z-50 p-6 flex flex-col gap-5 shadow-2xl">
                                <h2 className="font-bold text-xl border-b pb-2">Menu</h2>

                                <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>Home</NavLink>
                                <NavLink to="/Entertainment" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>Entertainment</NavLink>
                                <NavLink to="/Business" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>Business</NavLink>
                                <NavLink to="/General" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>General</NavLink>
                                <NavLink to="/Health" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>Health</NavLink>
                                <NavLink to="/Science" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>Science</NavLink>
                                <NavLink to="/Sports" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>Sports</NavLink>
                                <NavLink to="/Technology" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>Technology</NavLink>
                                <button
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="mt-auto bg-red-500 text-white p-2 rounded"
                                >
                                    Close
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </nav>
        </>
    );
}