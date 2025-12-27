import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaUsers, FaBuilding, FaIdCardAlt, FaExclamationTriangle } from 'react-icons/fa';
import api from '../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        refeicoesHoje: 0,
        totalColaboradoresAtivos: 0,
        totalDepartamentos: 0,
        totalFuncoes: 0,
        alertasPendentes: 0
    });
    const [chartData, setChartData] = useState([]);
    const [dateFilter, setDateFilter] = useState({
        startDate: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0]
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchStats();
        fetchChartData();
    }, []);

    useEffect(() => {
        fetchChartData();
    }, [dateFilter]);

    const fetchStats = async () => {
        try {
            const response = await api.get('/Dashboard/stats');
            setStats(response.data);
        } catch (error) {
            console.error('Erro ao carregar estatísticas:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchChartData = async () => {
        try {
            const response = await api.get('/Dashboard/chart', {
                params: {
                    startDate: dateFilter.startDate,
                    endDate: dateFilter.endDate
                }
            });
            setChartData(response.data);
        } catch (error) {
            console.error('Erro ao carregar gráfico:', error);
        }
    };

    const handleDateChange = (e) => {
        const { name, value } = e.target;
        setDateFilter(prev => ({ ...prev, [name]: value }));
    };

    const cards = [
        {
            title: 'Refeições Hoje',
            value: stats.refeicoesHoje,
            icon: <FaUtensils />,
            color: 'var(--color-accent)',
            trend: 'Hoje'
        },
        {
            title: 'Colaboradores',
            value: stats.totalColaboradoresAtivos,
            icon: <FaUsers />,
            color: 'var(--color-info)',
            trend: 'Ativos'
        },
        {
            title: 'Departamentos',
            value: stats.totalDepartamentos,
            icon: <FaBuilding />,
            color: 'var(--color-success)',
            trend: 'Total'
        },
        {
            title: 'Funções',
            value: stats.totalFuncoes,
            icon: <FaIdCardAlt />,
            color: 'var(--color-warning)',
            trend: 'Total'
        },
        {
            title: 'Justificativas Pendentes',
            value: stats.alertasPendentes,
            icon: <FaExclamationTriangle />,
            color: '#ef4444', // Red for alert
            trend: 'Ação Necessária',
            link: '/justificativas'
        },
    ];

    if (isLoading) return <div className="loading">Carregando dashboard...</div>;

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Visão geral do sistema de refeitório.</p>
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                    {new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {cards.map((stat, index) => (
                    stat.link ? (
                        <Link key={index} to={stat.link} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer', transition: 'transform 0.2s' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '12px',
                                        backgroundColor: `${stat.color}20`, // 20% opacity
                                        color: stat.color,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.5rem'
                                    }}>
                                        {stat.icon}
                                    </div>
                                    <span style={{
                                        fontSize: '0.75rem',
                                        fontWeight: '600',
                                        color: stat.trend === 'Ação Necessária' ? '#ef4444' : 'var(--color-text-muted)',
                                        backgroundColor: stat.trend === 'Ação Necessária' ? '#fee2e2' : '#f3f4f6',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '9999px'
                                    }}>
                                        {stat.trend}
                                    </span>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontWeight: '500', marginBottom: '0.25rem' }}>{stat.title}</h3>
                                    <p style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--color-primary)' }}>{stat.value}</p>
                                </div>
                            </div>
                        </Link>
                    ) : (
                        <div key={index} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    backgroundColor: `${stat.color}20`, // 20% opacity
                                    color: stat.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.5rem'
                                }}>
                                    {stat.icon}
                                </div>
                                <span style={{
                                    fontSize: '0.75rem',
                                    fontWeight: '600',
                                    color: stat.trend === 'Ação Necessária' ? '#ef4444' : 'var(--color-text-muted)',
                                    backgroundColor: stat.trend === 'Ação Necessária' ? '#fee2e2' : '#f3f4f6',
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '9999px'
                                }}>
                                    {stat.trend}
                                </span>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontWeight: '500', marginBottom: '0.25rem' }}>{stat.title}</h3>
                                <p style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--color-primary)' }}>{stat.value}</p>
                            </div>
                        </div>
                    )
                ))}
            </div>

            <div className="card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <h3 style={{ color: 'var(--color-primary)', margin: 0 }}>Refeições por Departamento</h3>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>De:</label>
                            <input
                                type="date"
                                name="startDate"
                                value={dateFilter.startDate}
                                onChange={handleDateChange}
                                style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}
                            />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Até:</label>
                            <input
                                type="date"
                                name="endDate"
                                value={dateFilter.endDate}
                                onChange={handleDateChange}
                                style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}
                            />
                        </div>
                    </div>
                </div>

                <div style={{ height: '400px', width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
                    {chartData.length === 0 ? (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-text-muted)' }}>
                            Nenhum dado encontrado para o período selecionado.
                        </div>
                    ) : (
                        chartData.map((item, index) => {
                            const maxVal = Math.max(...chartData.map(d => d.quantidade));
                            const percentage = (item.quantidade / maxVal) * 100;

                            return (
                                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '150px', textAlign: 'right', fontSize: '0.9rem', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={item.departamento}>
                                        {item.departamento}
                                    </div>
                                    <div style={{ flex: 1, backgroundColor: '#f3f4f6', borderRadius: '4px', height: '24px', position: 'relative' }}>
                                        <div style={{
                                            width: `${percentage}%`,
                                            backgroundColor: 'var(--color-accent)',
                                            height: '100%',
                                            borderRadius: '4px',
                                            transition: 'width 0.5s ease-in-out',
                                            minWidth: '2px'
                                        }}></div>
                                        <span style={{
                                            position: 'absolute',
                                            left: '10px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            fontSize: '0.8rem',
                                            color: percentage > 10 ? 'white' : 'var(--color-text-primary)',
                                            fontWeight: '600'
                                        }}>
                                            {item.quantidade}
                                        </span>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
