import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation, NavLink } from 'react-router-dom';
import {
    FaUsers,
    FaUtensils,
    FaBuilding,
    FaBars,
    FaSignOutAlt,
    FaExclamationTriangle,
    FaHome,
    FaIdCard,
    FaUserCog
} from 'react-icons/fa';
import './Layout.css';

const Layout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    // Get user info from localStorage
    const userRole = localStorage.getItem('role');
    const userPermissoes = (localStorage.getItem('permissoes') || '').split(',');
    // Mock user name for display - in a real app, store this in localStorage or Context
    const userName = 'Usuário';

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('permissoes');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const menuItems = [
        { path: '/', icon: <FaHome />, label: 'Dashboard', permission: 'Dashboard' },
        { path: '/colaboradores', icon: <FaUsers />, label: 'Colaboradores', permission: 'Colaboradores' },
        { path: '/refeicoes', icon: <FaUtensils />, label: 'Refeições', permission: 'Refeicoes' },
        { path: '/departamentos', icon: <FaBuilding />, label: 'Departamentos', permission: 'Departamentos' },
        { path: '/funcoes', icon: <FaIdCard />, label: 'Funções', permission: 'Funcoes' },
        { path: '/justificativas', icon: <FaExclamationTriangle />, label: 'Justificativas', permission: 'Justificativas' },
        { path: '/usuarios', icon: <FaUserCog />, label: 'Usuários', role: 'SuperAdmin' } // Apenas SuperAdmin
    ];

    const filteredMenuItems = menuItems.filter(item => {
        // Se for SuperAdmin, vê tudo
        if (userRole === 'SuperAdmin') return true;

        // Se o item requer role específica (ex: Usuários)
        if (item.role && item.role !== userRole) return false;

        // Se o item requer permissão, verifica se o usuário tem
        if (item.permission) {
            return userPermissoes.includes(item.permission);
        }

        return true; // Se não tem restrição, mostra
    });

    const currentTitle = menuItems.find(i => i.path === location.pathname)?.label || 'Dashboard';

    return (
        <div className="layout-container">
            <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <div className="logo-area">
                        <FaUtensils style={{ fontSize: '1.5rem', color: 'var(--color-accent)' }} />
                        <span className="brand-name">Portal Refeições</span>
                    </div>
                    <button className="toggle-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                        <FaBars />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    <ul>
                        {filteredMenuItems.map((item) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                >
                                    {item.icon}
                                    <span className="label">{item.label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="sidebar-footer">
                    <div className="user-info">
                        <div className="user-avatar">
                            {userName.charAt(0)}
                        </div>
                        <div className="user-details">
                            <span className="user-name">{userName}</span>
                            <span className="user-role">{userRole || 'Usuário'}</span>
                        </div>
                    </div>
                    <button onClick={handleLogout} className="logout-btn" title="Sair">
                        <FaSignOutAlt />
                    </button>
                </div>
            </aside>

            <main className="main-content">
                <header className="top-header">
                    <button className="mobile-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                        <FaBars />
                    </button>
                    <h2 className="header-title">{currentTitle}</h2>
                </header>
                <div className="content-wrapper">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;