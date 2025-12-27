import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import api from '../../services/api';
import '../Departamentos/Departamentos.css'; // Reusing styles

const FuncoesList = () => {
    const [funcoes, setFuncoes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchFuncoes();
    }, []);

    const fetchFuncoes = async () => {
        try {
            const response = await api.get('/Funcoes');
            setFuncoes(response.data);
        } catch (err) {
            console.error('Erro ao buscar funções:', err);
            setError('Não foi possível carregar as funções.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Tem certeza que deseja excluir esta função?')) {
            try {
                await api.delete(`/Funcoes/${id}`);
                setFuncoes(funcoes.filter(f => f.id !== id));
            } catch (err) {
                console.error('Erro ao excluir:', err);
                alert('Erro ao excluir função. Verifique se existem colaboradores vinculados.');
            }
        }
    };

    if (isLoading) return <div className="loading">Carregando...</div>;

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Funções</h1>
                <Link to="/funcoes/nova" className="btn-primary">
                    <FaPlus /> Nova Função
                </Link>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {funcoes.map((func) => (
                            <tr key={func.id}>
                                <td>{func.id}</td>
                                <td>{func.nome}</td>
                                <td className="actions-cell">
                                    <Link to={`/funcoes/editar/${func.id}`} className="action-btn edit" title="Editar">
                                        <FaEdit />
                                    </Link>
                                    <button onClick={() => handleDelete(func.id)} className="action-btn delete" title="Excluir">
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {funcoes.length === 0 && (
                            <tr>
                                <td colSpan="3" className="text-center">Nenhuma função encontrada.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default FuncoesList;
