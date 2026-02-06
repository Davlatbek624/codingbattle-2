import React from 'react';
// import Flag from 'react-world-flags';

export default function Home() {
  return (
   
    <>
        <h1 className="text-3xl font-bold text-center mt-10">Welcome to the Home Page</h1>
        <p className="text-center mt-4">This is the main content area.</p>
        <div className="flex justify-center mt-8">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md">Get Started</button>
        </div>
        <footer className="mt-10">
          <p className="text-center text-gray-500">© 2023 Your Company. All rights reserved.</p>
        </footer>
        
    </>
  );
}