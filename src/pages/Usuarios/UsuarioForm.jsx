import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import '../Departamentos/Departamentos.css'; // Reusing styles

const UsuarioForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'Admin',
        permissoes: [] // Array of selected permissions
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const availableModules = [
        { id: 'Dashboard', label: 'Dashboard' },
        { id: 'Colaboradores', label: 'Colaboradores' },
        { id: 'Refeicoes', label: 'Refeições' },
        { id: 'Departamentos', label: 'Departamentos' },
        { id: 'Funcoes', label: 'Funções' },
        { id: 'Justificativas', label: 'Justificativas' }
    ];

    useEffect(() => {
        if (isEditing) {
            fetchUsuario();
        }
    }, [id]);

    const fetchUsuario = async () => {
        try {
            setIsLoading(true);
            const response = await api.get(`/Usuarios/${id}`);

            if (!response || !response.data) {
                throw new Error('Dados não recebidos do servidor');
            }

            const data = response.data;
            const username = data.username || '';
            const role = data.role || 'Admin';
            let permissoes = [];

            if (data.permissoes && typeof data.permissoes === 'string') {
                permissoes = data.permissoes.split(',');
            }

            setFormData(prev => ({
                ...prev,
                username,
                role,
                permissoes
            }));
        } catch (err) {
            console.error('Erro ao buscar usuário:', err);
            let errorMsg = 'Erro ao carregar dados do usuário.';
            if (err.response && err.response.data) {
                errorMsg = typeof err.response.data === 'string' ? err.response.data : JSON.stringify(err.response.data);
            } else if (err.message) {
                errorMsg = err.message;
            }
            setError(errorMsg);
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePermissionChange = (moduleId) => {
        setFormData(prev => {
            const currentPermissoes = prev.permissoes;
            if (currentPermissoes.includes(moduleId)) {
                return { ...prev, permissoes: currentPermissoes.filter(p => p !== moduleId) };
            } else {
                return { ...prev, permissoes: [...currentPermissoes, moduleId] };
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const permissoesStr = Array.isArray(formData.permissoes) ? formData.permissoes.join(',') : '';

        const payload = {
            username: formData.username,
            role: formData.role,
            permissoes: permissoesStr
        };

        if (formData.password) {
            payload.password = formData.password;
        }

        try {
            if (isEditing) {
                await api.put(`/Usuarios/${id}`, payload);
            } else {
                if (!formData.password) {
                    setError('Senha é obrigatória para novos usuários.');
                    setIsLoading(false);
                    return;
                }
                await api.post('/Usuarios', payload);
            }
            navigate('/usuarios');
        } catch (err) {
            console.error('Erro ao salvar:', err);
            let errorMsg = 'Erro ao salvar usuário.';
            if (err.response && err.response.data) {
                errorMsg = typeof err.response.data === 'string' ? err.response.data : JSON.stringify(err.response.data);
            }
            setError(errorMsg);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading && isEditing && !formData.username) return <div className="loading">Carregando...</div>;

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>{isEditing ? 'Editar Usuário' : 'Novo Usuário'}</h1>
            </div>

            <div className="form-container">
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Usuário *</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            maxLength={50}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">{isEditing ? 'Nova Senha (Opcional)' : 'Senha *'}</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder={isEditing ? 'Deixe em branco para manter a atual' : ''}
                            required={!isEditing}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="role">Função (Role) *</label>
                        <select
                            id="role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}
                        >
                            <option value="Admin">Admin</option>
                            <option value="SuperAdmin">SuperAdmin</option>
                        </select>
                    </div>

                    {formData.role !== 'SuperAdmin' && (
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Permissões de Acesso</label>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.5rem' }}>
                                {availableModules.map(module => (
                                    <label key={module.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem' }}>
                                        <input
                                            type="checkbox"
                                            checked={Array.isArray(formData.permissoes) && formData.permissoes.includes(module.id)}
                                            onChange={() => handlePermissionChange(module.id)}
                                        />
                                        <span style={{ fontSize: '0.9rem' }}>{module.label}</span>
                                    </label>
                                ))}
                            </div>
                            <small style={{ color: '#6b7280', marginTop: '0.25rem', display: 'block' }}>
                                Selecione os módulos que este usuário poderá acessar.
                            </small>
                        </div>
                    )}

                    <div className="form-actions">
                        <Link to="/usuarios" className="btn-secondary">
                            Cancelar
                        </Link>
                        <button type="submit" className="btn-primary" disabled={isLoading}>
                            {isLoading ? 'Salvando...' : 'Salvar'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UsuarioForm;
