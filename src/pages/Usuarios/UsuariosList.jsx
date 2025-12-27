import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaUserShield, FaUser } from 'react-icons/fa';
import api from '../../services/api';
import '../Departamentos/Departamentos.css'; // Reusing styles

const UsuariosList = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchUsuarios();
    }, []);

    const fetchUsuarios = async () => {
        try {
            const response = await api.get('/Usuarios');
            setUsuarios(response.data);
        } catch (err) {
            console.error('Erro ao buscar usuários:', err);
            setError('Não foi possível carregar os usuários. Verifique se você tem permissão de SuperAdmin.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <div className="loading">Carregando...</div>;

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Gerenciamento de Usuários</h1>
                <Link to="/usuarios/novo" className="btn-primary">
                    <FaPlus /> Novo Usuário
                </Link>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Usuário</th>
                            <th>Função (Role)</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <FaUser className="text-muted" />
                                        {user.username}
                                    </div>
                                </td>
                                <td>
                                    {user.role === 'SuperAdmin' ? (
                                        <span style={{ color: '#ef4444', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <FaUserShield /> {user.role}
                                        </span>
                                    ) : (
                                        <span style={{ color: '#3b82f6' }}>{user.role}</span>
                                    )}
                                </td>
                                <td className="actions-cell">
                                    <Link to={`/usuarios/editar/${user.id}`} className="action-btn edit" title="Editar">
                                        <FaEdit />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {usuarios.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center">Nenhum usuário encontrado.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsuariosList;
