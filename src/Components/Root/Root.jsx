import React from 'react';
import Navbar from './../Navabar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';

const Root = () => {

    return (
      <div className='flex flex-col'>
        <header>
          <Navbar></Navbar>
        </header>
        <main className='mt-1 flex-1 h-screen'>
          <Outlet></Outlet>
        </main>
        <Footer></Footer>
      </div>
    );
};

export default Root;