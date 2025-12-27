import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import api from '../../services/api';
import './Departamentos.css';

const DepartamentosList = () => {
    const [departamentos, setDepartamentos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDepartamentos();
    }, []);

    const fetchDepartamentos = async () => {
        try {
            const response = await api.get('/Departamentos');
            setDepartamentos(response.data);
        } catch (err) {
            console.error('Erro ao buscar departamentos:', err);
            setError('Não foi possível carregar os departamentos.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Tem certeza que deseja excluir este departamento?')) {
            try {
                await api.delete(`/Departamentos/${id}`);
                setDepartamentos(departamentos.filter(d => d.id !== id));
            } catch (err) {
                console.error('Erro ao excluir:', err);
                alert('Erro ao excluir departamento. Verifique se existem colaboradores vinculados.');
            }
        }
    };

    if (isLoading) return <div className="loading">Carregando...</div>;

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Departamentos</h1>
                <Link to="/departamentos/novo" className="btn-primary">
                    <FaPlus /> Novo Departamento
                </Link>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Departamento Genérico</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {departamentos.map((dept) => (
                            <tr key={dept.id}>
                                <td>{dept.id}</td>
                                <td>{dept.nome}</td>
                                <td>{dept.departamentoGenerico || '-'}</td>
                                <td className="actions-cell">
                                    <Link to={`/departamentos/editar/${dept.id}`} className="action-btn edit" title="Editar">
                                        <FaEdit />
                                    </Link>
                                    <button onClick={() => handleDelete(dept.id)} className="action-btn delete" title="Excluir">
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {departamentos.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center">Nenhum departamento encontrado.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DepartamentosList;
