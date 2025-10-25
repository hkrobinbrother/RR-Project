import React from 'react';
import Footer from '../Footer/Footer';
import Header from '../Header/Navbar';
import { Outlet } from 'react-router';

const Layout = () => {
    return (
        <div>
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Layout;