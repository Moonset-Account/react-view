import React from 'react';
import './Layout.css';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <Header />
      <main className="dashboard-main">
        {children}
      </main>
    </div>
  );
};

export default Layout;
