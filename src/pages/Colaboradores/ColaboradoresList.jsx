import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes, FaSearch, FaList } from 'react-icons/fa';
import api from '../../services/api';
import '../Departamentos/Departamentos.css'; // Reusing styles

const ColaboradoresList = () => {
    const [colaboradores, setColaboradores] = useState([]);
    const [departamentos, setDepartamentos] = useState([]);
    const [funcoes, setFuncoes] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [hasSearched, setHasSearched] = useState(false);

    // Filtros
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDept, setSelectedDept] = useState('');
    const [selectedFunc, setSelectedFunc] = useState('');

    useEffect(() => {
        fetchDependencies();
    }, []);

    const fetchDependencies = async () => {
        try {
            const [deptRes, funcRes] = await Promise.all([
                api.get('/Departamentos'),
                api.get('/Funcoes')
            ]);
            setDepartamentos(deptRes.data);
            setFuncoes(funcRes.data);
        } catch (err) {
            console.error('Erro ao carregar filtros:', err);
        }
    };

    const handleSearch = async (listarTodos = false) => {
        setIsLoading(true);
        setError('');
        setHasSearched(true);
        try {
            const params = {};

            if (!listarTodos) {
                if (searchTerm) params.searchString = searchTerm;
                if (selectedDept) params.departamentoId = selectedDept;
                if (selectedFunc) params.funcaoId = selectedFunc;
            } else {
                // Limpar filtros visuais se clicar em Listar Todos
                setSearchTerm('');
                setSelectedDept('');
                setSelectedFunc('');
            }

            const response = await api.get('/Colaboradores', { params });
            setColaboradores(response.data);
        } catch (err) {
            console.error('Erro ao buscar colaboradores:', err);
            setError('Não foi possível carregar os colaboradores.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Tem certeza que deseja excluir este colaborador?')) {
            try {
                await api.delete(`/Colaboradores/${id}`);
                setColaboradores(colaboradores.filter(c => c.id !== id));
            } catch (err) {
                console.error('Erro ao excluir:', err);
                alert('Erro ao excluir colaborador.');
            }
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Colaboradores</h1>
                <Link to="/colaboradores/novo" className="btn-primary">
                    <FaPlus /> Novo Colaborador
                </Link>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="filters-container" style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '1.5rem',
                flexWrap: 'wrap',
                backgroundColor: 'white',
                padding: '1rem',
                borderRadius: '0.5rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                alignItems: 'flex-end'
            }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 'bold' }}>Buscar</label>
                    <div style={{ position: 'relative' }}>
                        <input
                            type="text"
                            placeholder="Nome ou Cartão..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.5rem 0.5rem 0.5rem 2rem',
                                borderRadius: '0.25rem',
                                border: '1px solid #ccc'
                            }}
                        />
                        <FaSearch style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                    </div>
                </div>

                <div style={{ flex: 1, minWidth: '150px' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 'bold' }}>Departamento</label>
                    <select
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        style={{ width: '100%', padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #ccc' }}
                    >
                        <option value="">Todos</option>
                        {departamentos.map(dept => (
                            <option key={dept.id} value={dept.id}>{dept.nome}</option>
                        ))}
                    </select>
                </div>

                <div style={{ flex: 1, minWidth: '150px' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 'bold' }}>Função</label>
                    <select
                        value={selectedFunc}
                        onChange={(e) => setSelectedFunc(e.target.value)}
                        style={{ width: '100%', padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #ccc' }}
                    >
                        <option value="">Todas</option>
                        {funcoes.map(func => (
                            <option key={func.id} value={func.id}>{func.nome}</option>
                        ))}
                    </select>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => handleSearch(false)}
                        className="btn-primary"
                        style={{ height: '38px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <FaSearch /> Filtrar
                    </button>
                    <button
                        onClick={() => handleSearch(true)}
                        className="btn-secondary"
                        style={{ height: '38px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <FaList /> Listar Todos
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className="loading">Carregando...</div>
            ) : (
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Foto</th>
                                <th>Nome</th>
                                <th>Cartão</th>
                                <th>Departamento</th>
                                <th>Função</th>
                                <th>Ativo</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {colaboradores.map((colab) => (
                                <tr key={colab.id}>
                                    <td>{colab.id}</td>
                                    <td>
                                        {colab.foto ? (
                                            <img
                                                src={`data:image/jpeg;base64,${colab.foto}`}
                                                alt={colab.nome}
                                                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', fontSize: '0.75rem' }}>
                                                Sem
                                            </div>
                                        )}
                                    </td>
                                    <td>{colab.nome}</td>
                                    <td>{colab.cartaoPonto}</td>
                                    <td>{colab.departamento || colab.departamentoNome || '-'}</td>
                                    <td>{colab.funcao || colab.funcaoNome || '-'}</td>
                                    <td>
                                        {colab.ativo ? <FaCheck color="green" /> : <FaTimes color="red" />}
                                    </td>
                                    <td className="actions-cell">
                                        <Link to={`/colaboradores/editar/${colab.id}`} className="action-btn edit" title="Editar">
                                            <FaEdit />
                                        </Link>
                                        <button onClick={() => handleDelete(colab.id)} className="action-btn delete" title="Excluir">
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {colaboradores.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="text-center">
                                        {hasSearched
                                            ? "Nenhum colaborador encontrado com os filtros selecionados."
                                            : "Utilize os filtros acima ou clique em 'Listar Todos' para ver os colaboradores."}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ColaboradoresList;
