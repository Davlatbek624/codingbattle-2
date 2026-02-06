import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LuMenu } from 'react-icons/lu';
import { NavLink } from 'react-router-dom';
import uzbimg from "../../assets/image.png"
import { IoChevronDown } from 'react-icons/io5';

export default function Navbar() {
    const { t, i18n } = useTranslation();
    const toggleDarkMode = () => {
        document.documentElement.classList.toggle('dark');
    };
    const changeLanguage = (e) => {
        i18n.changeLanguage(e.target.value);
    };
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    return (
        <><hr className='mb-20' />
            <nav className='py-6 bg-[#109BE9] fixed z-50 top-0 left-0 w-full shadow '>
                <div className="container max-w-7xl  flex items-center justify-between px-5 mx-auto">
                    <div className="flex gap-7.5 items-center justify-center">
                        <NavLink to="/" className={({ isActive }) => `${isActive ? "text-red-600  " : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[]:hidden text-gray-50 text-[18px]`}>{t("home")}</NavLink>
                        <NavLink to="/Business" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[280px]:hidden text-gray-50 text-[18px]`}>{t("business")}</NavLink>
                        <NavLink to="/Entertainment" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[430px]:hidden text-gray-50 text-[18px]`}>{t("entertainment")}</NavLink>
                        <NavLink to="/General" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[450px]:hidden text-gray-50 text-[18px]`}>{t("general")}</NavLink>
                        <NavLink to="/Health" className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-200 "}  duration-300  max-[580px]:hidden text-gray-50 text-[18px]`}>{t("health")}</NavLink>
                    </div>
                    <button onClick={toggleDarkMode} className="p-2 bg-blue-500 text-white rounded-full">
                        🌙 / ☀️
                    </button>
                    <div className="relative max-[920px]:hidden">
                        <select
                            onChange={changeLanguage}
                            defaultValue={i18n.language}
                            className="appearance-none   bg-white/10 hover:bg-white/20 text-white text-sm font-semibold py-2 px-5 pr-10 rounded-xl cursor-pointer outline-none border border-white/30 backdrop-blur-sm transition-all duration-300"
                        >
                            <option value="en" className=" bg-gray-300"> <img src={uzbimg} alt="" />  <span className='text-gray-900 bg-white'>{t("english")}</span> </option>
                            <option value="ru" className=" bg-gray-300">   <span className='text-gray-900 bg-white'>{t("russian")}</span> </option>
                            <option value="uz" className=" bg-gray-300">   <span className='text-gray-900 bg-white'>{t("uzbek")}</span> </option>
                        </select>

                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white/70">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    <button
                        onClick={() => setMobileMenuOpen(true)}
                        className="text-white text-3xl min-[870px]:hidden"
                    >
                        <LuMenu />
                    </button>

                    {mobileMenuOpen && (
                        <>
                            <div
                                className="fixed inset-0 bg-black/70 z-40"
                                onClick={() => setMobileMenuOpen(false)}
                            ></div>

                            <div className="fixed left-0 top-0 h-full w-64 bg-blue-400 z-50 p-6 flex justify-between flex-col gap-5 shadow-2xl">
                                <div className="flex border-b pb-2 items-center gap-3 justify-between">
                                    <h2 className="font-bold text-xl ">{t("menu")}</h2>

                                </div>

                                <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>{t("home")}</NavLink>
                                <NavLink to="/Entertainment" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>{t("entertainment")}</NavLink>
                                <NavLink to="/Business" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>{t("business")}</NavLink>
                                <NavLink to="/General" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>{t("general")}</NavLink>
                                <NavLink to="/Health" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-red-600" : " hover:scale-105 hover:text-gray-700 "}  duration-300 text-black text-[18px]`}>{t("health")}</NavLink>
                                <div className="w-full flex flex-col mt-auto gap-4">
                                    <div className="flex bg-white p-1 bottom-0 rounded-xl w-full">
                                        {[
                                            { code: 'uz', label: 'UZ' },
                                            { code: 'ru', label: 'RU' },
                                            { code: 'en', label: 'EN' }
                                        ].map((lang) => (
                                            <button
                                                key={lang.code}
                                                onClick={() => i18n.changeLanguage(lang.code)}
                                                className={`flex-1 py-1.75 rounded-lg text-sm font-bold transition-all duration-300 ${i18n.language === lang.code
                                                    ? "bg-blue-400 text-white shadow-md scale-105"
                                                    : "text-blue-400 hover:text-blue-600"
                                                    }`}
                                            >
                                                {lang.label}
                                            </button>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="mt-auto bg-red-500 text-white p-2 rounded-xl"
                                    >
                                        {t("close")}
                                    </button>

                                </div>
                            </div>
                        </>
                    )}
                </div>
            </nav>
        </>
    );
}