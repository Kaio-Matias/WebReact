import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { FaBuilding, FaLayerGroup, FaSave, FaArrowLeft } from 'react-icons/fa';

const DepartamentoForm = () => {
    const [nome, setNome] = useState('');
    const [departamentoGenerico, setDepartamentoGenerico] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;

    useEffect(() => {
        if (isEditing) {
            fetchDepartamento();
        }
    }, [id]);

    const fetchDepartamento = async () => {
        try {
            setIsLoading(true);
            const response = await api.get(`/Departamentos/${id}`);
            const { nome, departamentoGenerico } = response.data;
            setNome(nome);
            setDepartamentoGenerico(departamentoGenerico || '');
        } catch (err) {
            console.error('Erro ao buscar departamento:', err);
            setError('Erro ao carregar dados do departamento.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const data = {
            id: isEditing ? parseInt(id) : 0,
            nome,
            departamentoGenerico: departamentoGenerico || null
        };

        try {
            if (isEditing) {
                await api.put(`/Departamentos/${id}`, data);
            } else {
                await api.post('/Departamentos', data);
            }
            navigate('/departamentos');
        } catch (err) {
            console.error('Erro ao salvar:', err);
            setError('Erro ao salvar departamento. Verifique os dados.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading && isEditing && !nome) return <div className="loading">Carregando...</div>;

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>{isEditing ? 'Editar Departamento' : 'Novo Departamento'}</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Gerencie as áreas da empresa.</p>
                </div>
                <Link to="/departamentos" className="btn-secondary">
                    <FaArrowLeft /> Voltar
                </Link>
            </div>

            <div className="form-container" style={{ maxWidth: '600px' }}>
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="nome"><FaBuilding style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} /> Nome do Departamento *</label>
                        <input
                            type="text"
                            id="nome"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                            maxLength={100}
                            placeholder="Ex: Recursos Humanos"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="departamentoGenerico"><FaLayerGroup style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} /> Departamento Genérico (Opcional)</label>
                        <input
                            type="text"
                            id="departamentoGenerico"
                            value={departamentoGenerico}
                            onChange={(e) => setDepartamentoGenerico(e.target.value)}
                            maxLength={100}
                            placeholder="Ex: Administrativo"
                        />
                        <small style={{ color: 'var(--color-text-muted)', marginTop: '0.25rem', display: 'block' }}>
                            Usado para agrupar departamentos similares em relatórios.
                        </small>
                    </div>

                    <div className="form-actions">
                        <Link to="/departamentos" className="btn-secondary">
                            Cancelar
                        </Link>
                        <button type="submit" className="btn-primary" disabled={isLoading}>
                            <FaSave /> {isLoading ? 'Salvando...' : 'Salvar Departamento'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DepartamentoForm;
