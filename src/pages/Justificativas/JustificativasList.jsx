import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FaExclamationTriangle, FaCheckCircle, FaHistory, FaSave, FaUser, FaClock } from 'react-icons/fa';

const JustificativasList = () => {
    const [activeTab, setActiveTab] = useState('pendentes'); // 'pendentes' or 'historico'
    const [pendentes, setPendentes] = useState([]);
    const [historico, setHistorico] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [justificativaTexto, setJustificativaTexto] = useState({});
    const [submittingId, setSubmittingId] = useState(null);

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            if (activeTab === 'pendentes') {
                const response = await api.get('/Justificativas/pendentes');
                setPendentes(response.data);
            } else {
                const response = await api.get('/Justificativas/historico');
                setHistorico(response.data);
            }
        } catch (error) {
            console.error('Erro ao buscar dados:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleJustificar = async (registroId) => {
        const motivo = justificativaTexto[registroId];
        if (!motivo) return;

        try {
            setSubmittingId(registroId);
            await api.post('/Justificativas', {
                registroRefeicaoId: registroId,
                motivo: motivo,
                responsavel: 'Administrador' // TODO: Pegar do usuário logado
            });

            // Remove da lista e limpa texto
            setPendentes(prev => prev.filter(p => p.id !== registroId));
            setJustificativaTexto(prev => ({ ...prev, [registroId]: '' }));
            alert('Justificativa salva com sucesso!');
        } catch (error) {
            console.error('Erro ao salvar justificativa:', error);
            alert('Erro ao salvar justificativa.');
        } finally {
            setSubmittingId(null);
        }
    };

    const handleTextChange = (id, text) => {
        setJustificativaTexto(prev => ({
            ...prev,
            [id]: text
        }));
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>Justificativas de Refeições</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        Gerencie as refeições excedentes e visualize o histórico.
                    </p>
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--color-border)' }}>
                <button
                    onClick={() => setActiveTab('pendentes')}
                    style={{
                        padding: '1rem 2rem',
                        border: 'none',
                        background: 'none',
                        borderBottom: activeTab === 'pendentes' ? '3px solid var(--color-accent)' : '3px solid transparent',
                        color: activeTab === 'pendentes' ? 'var(--color-accent)' : 'var(--color-text-muted)',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <FaExclamationTriangle /> Pendentes
                </button>
                <button
                    onClick={() => setActiveTab('historico')}
                    style={{
                        padding: '1rem 2rem',
                        border: 'none',
                        background: 'none',
                        borderBottom: activeTab === 'historico' ? '3px solid var(--color-accent)' : '3px solid transparent',
                        color: activeTab === 'historico' ? 'var(--color-accent)' : 'var(--color-text-muted)',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <FaHistory /> Histórico
                </button>
            </div>

            {isLoading ? (
                <div className="loading">Carregando...</div>
            ) : (
                <>
                    {activeTab === 'pendentes' && (
                        pendentes.length === 0 ? (
                            <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-success)' }}>
                                <FaCheckCircle style={{ fontSize: '3rem', marginBottom: '1rem' }} />
                                <h3>Tudo Certo!</h3>
                                <p>Não há refeições excedentes pendentes de justificativa.</p>
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                {pendentes.map(registro => (
                                    <div key={registro.id} className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--color-warning)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                                <div style={{
                                                    width: '50px',
                                                    height: '50px',
                                                    borderRadius: '50%',
                                                    backgroundColor: '#fef3c7',
                                                    color: '#d97706',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '1.5rem'
                                                }}>
                                                    <FaExclamationTriangle />
                                                </div>
                                                <div>
                                                    <h3 style={{ fontSize: '1.1rem', color: 'var(--color-primary)' }}>{registro.nomeColaborador}</h3>
                                                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                                                        {registro.nomeDepartamento} • {registro.nomeFuncao}
                                                    </p>
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <p style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                                    {new Date(registro.dataHoraRegistro).toLocaleDateString()} às {new Date(registro.dataHoraRegistro).toLocaleTimeString()}
                                                </p>
                                                <span style={{
                                                    backgroundColor: '#fee2e2',
                                                    color: '#ef4444',
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '999px',
                                                    fontSize: '0.8rem',
                                                    fontWeight: '600'
                                                }}>
                                                    Refeição Excedente
                                                </span>
                                            </div>
                                        </div>

                                        <div style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>
                                                Motivo da Liberação:
                                            </label>
                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                <input
                                                    type="text"
                                                    placeholder="Digite o motivo..."
                                                    style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}
                                                    value={justificativaTexto[registro.id] || ''}
                                                    onChange={(e) => handleTextChange(registro.id, e.target.value)}
                                                />
                                                <button
                                                    className="btn-primary"
                                                    onClick={() => handleJustificar(registro.id)}
                                                    disabled={submittingId === registro.id || !justificativaTexto[registro.id]}
                                                >
                                                    {submittingId === registro.id ? 'Salvando...' : <><FaSave /> Justificar</>}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )
                    )}

                    {activeTab === 'historico' && (
                        historico.length === 0 ? (
                            <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                                <FaHistory style={{ fontSize: '3rem', marginBottom: '1rem' }} />
                                <h3>Histórico Vazio</h3>
                                <p>Nenhuma justificativa registrada ainda.</p>
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                {historico.map(just => (
                                    <div key={just.id} className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--color-success)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                                <div style={{
                                                    width: '50px',
                                                    height: '50px',
                                                    borderRadius: '50%',
                                                    backgroundColor: '#dcfce7',
                                                    color: '#16a34a',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '1.5rem'
                                                }}>
                                                    <FaCheckCircle />
                                                </div>
                                                <div>
                                                    <h3 style={{ fontSize: '1.1rem', color: 'var(--color-primary)' }}>
                                                        {just.registroRefeicao?.nomeColaborador || 'Colaborador'}
                                                    </h3>
                                                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                                                        Justificado por: {just.responsavel}
                                                    </p>
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <p style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                                    <FaClock style={{ marginRight: '0.5rem', color: 'var(--color-text-muted)' }} />
                                                    {new Date(just.dataJustificativa).toLocaleDateString()} às {new Date(just.dataJustificativa).toLocaleTimeString()}
                                                </p>
                                            </div>
                                        </div>

                                        <div style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                            <p style={{ fontWeight: '600', color: 'var(--color-primary)', marginBottom: '0.25rem' }}>Motivo:</p>
                                            <p style={{ color: 'var(--color-text-secondary)' }}>{just.motivo}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )
                    )}
                </>
            )}
        </div>
    );
};

export default JustificativasList;
