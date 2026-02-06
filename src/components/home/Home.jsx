import React from 'react';
import { useTranslation } from 'react-i18next';
// import Flag from 'react-world-flags';

export default function Home() {
    const { t, i18n } = useTranslation();

    return (

        <>
            <h1 className="text-3xl font-bold text-center mt-10">{t("welcome-to")}</h1>
            <p className="text-center mt-4">...</p>
            <div className="flex justify-center mt-8">
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md">Start</button>
            </div>
            

        </>
    );
}