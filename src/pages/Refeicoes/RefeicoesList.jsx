import React, { useState, useEffect } from 'react';
import { FaCamera, FaTimes, FaSearch, FaCalendarAlt, FaFilter } from 'react-icons/fa';
import api from '../../services/api';
import '../Departamentos/Departamentos.css'; // Reusing styles

const RefeicoesList = () => {
    const [refeicoes, setRefeicoes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedFoto, setSelectedFoto] = useState(null);

    // Filtros
    const [dataInicio, setDataInicio] = useState(new Date().toISOString().split('T')[0]); // Default today
    const [dataFim, setDataFim] = useState(new Date().toISOString().split('T')[0]); // Default today
    const [tipoRefeicao, setTipoRefeicao] = useState('');

    useEffect(() => {
        // fetchRefeicoes(); // Removido para não carregar automaticamente
        setIsLoading(false);
    }, []);

    const fetchRefeicoes = async () => {
        setIsLoading(true);
        try {
            const params = {};
            if (dataInicio) params.startDate = dataInicio;
            if (dataFim) params.endDate = dataFim;
            if (tipoRefeicao) params.tipoRefeicao = tipoRefeicao;

            const response = await api.get('/Refeicoes', { params });
            setRefeicoes(response.data);
            setError('');
        } catch (err) {
            console.error('Erro ao buscar refeições:', err);
            setError('Não foi possível carregar o histórico de refeições.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        fetchRefeicoes();
    };

    const getBadgeColor = (tipo) => {
        switch (tipo) {
            case 'Almoço': return '#10b981'; // Green
            case 'Jantar': return '#3b82f6'; // Blue
            case 'Café da Manhã': return '#f59e0b'; // Orange
            case 'Ceia': return '#1f2937'; // Dark
            default: return '#6b7280'; // Gray
        }
    };

    const handleShowFoto = async (id, nome, data) => {
        try {
            // Lazy load the photo
            const response = await api.get(`/Refeicoes/${id}`);
            const foto = response.data.fotoRegistro;
            if (foto) {
                setSelectedFoto({ src: `data:image/jpeg;base64,${foto}`, nome, data });
            } else {
                alert('Foto não disponível.');
            }
        } catch (err) {
            console.error('Erro ao carregar foto:', err);
            alert('Erro ao carregar a foto.');
        }
    };

    const closeFoto = () => setSelectedFoto(null);

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Histórico de Refeições</h1>
            </div>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleFilterSubmit} className="filters-container" style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '1.5rem',
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '0.5rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                alignItems: 'flex-end',
                flexWrap: 'wrap'
            }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--color-text-secondary)' }}>Data Início</label>
                    <div style={{ position: 'relative' }}>
                        <input
                            type="date"
                            value={dataInicio}
                            onChange={(e) => setDataInicio(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                fontSize: '0.95rem'
                            }}
                        />
                        <FaCalendarAlt style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                    </div>
                </div>

                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--color-text-secondary)' }}>Data Fim</label>
                    <div style={{ position: 'relative' }}>
                        <input
                            type="date"
                            value={dataFim}
                            onChange={(e) => setDataFim(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                fontSize: '0.95rem'
                            }}
                        />
                        <FaCalendarAlt style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                    </div>
                </div>

                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--color-text-secondary)' }}>Tipo de Refeição</label>
                    <select
                        value={tipoRefeicao}
                        onChange={(e) => setTipoRefeicao(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)',
                            fontSize: '0.95rem',
                            backgroundColor: 'white'
                        }}
                    >
                        <option value="">Todas</option>
                        <option value="Café_da_Manha">Café da Manhã</option>
                        <option value="Almoço">Almoço</option>
                        <option value="Jantar">Jantar</option>
                        <option value="Ceia">Ceia</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="btn-primary"
                    style={{ height: '45px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    <FaFilter /> Filtrar
                </button>
            </form>

            {isLoading ? (
                <div className="loading">Carregando refeições...</div>
            ) : (
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Data/Hora</th>
                                <th>Colaborador</th>
                                <th>Refeição</th>
                                <th>Depto / Função</th>
                                <th className="text-center">Registro Visual</th>
                            </tr>
                        </thead>
                        <tbody>
                            {refeicoes.map((item) => (
                                <tr key={item.id}>
                                    <td>{new Date(item.dataHoraRegistro).toLocaleString('pt-BR')}</td>
                                    <td style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                        {item.colaborador.nome}
                                    </td>
                                    <td>
                                        <span style={{
                                            backgroundColor: getBadgeColor(item.tipoRefeicao),
                                            color: 'white',
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '9999px',
                                            fontSize: '0.875rem'
                                        }}>
                                            {item.tipoRefeicao || 'N/A'}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>{item.colaborador.departamentoNome}</div>
                                        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{item.colaborador.funcaoNome}</div>
                                    </td>
                                    <td className="text-center">
                                        {item.hasFoto ? (
                                            <button
                                                onClick={() => handleShowFoto(item.id, item.colaborador.nome, item.dataHoraRegistro)}
                                                className="action-btn"
                                                style={{ backgroundColor: '#374151', color: 'white', margin: '0 auto' }}
                                                title="Ver Foto"
                                            >
                                                <FaCamera />
                                            </button>
                                        ) : (
                                            <span style={{ fontSize: '0.75rem', color: '#9ca3af', fontStyle: 'italic' }}>Sem foto</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {refeicoes.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center" style={{ padding: '2rem', color: 'var(--color-text-muted)' }}>
                                        Nenhum registro encontrado para o período selecionado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal de Foto */}
            {selectedFoto && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }} onClick={closeFoto}>
                    <div style={{
                        backgroundColor: 'white', padding: '1rem', borderRadius: '0.5rem',
                        maxWidth: '90vw', maxHeight: '90vh', position: 'relative'
                    }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <div>
                                <h3 style={{ margin: 0 }}>{selectedFoto.nome}</h3>
                                <small>{new Date(selectedFoto.data).toLocaleString('pt-BR')}</small>
                            </div>
                            <button onClick={closeFoto} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
                                <FaTimes />
                            </button>
                        </div>
                        <img src={selectedFoto.src} alt="Registro" style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default RefeicoesList;
