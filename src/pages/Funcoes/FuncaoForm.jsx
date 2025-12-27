import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { FaIdCard, FaSave, FaArrowLeft } from 'react-icons/fa';

const FuncaoForm = () => {
    const [nome, setNome] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;

    useEffect(() => {
        if (isEditing) {
            fetchFuncao();
        }
    }, [id]);

    const fetchFuncao = async () => {
        try {
            setIsLoading(true);
            const response = await api.get(`/Funcoes/${id}`);
            const { nome } = response.data;
            setNome(nome);
        } catch (err) {
            console.error('Erro ao buscar função:', err);
            setError('Erro ao carregar dados da função.');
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
            nome
        };

        try {
            if (isEditing) {
                await api.put(`/Funcoes/${id}`, data);
            } else {
                await api.post('/Funcoes', data);
            }
            navigate('/funcoes');
        } catch (err) {
            console.error('Erro ao salvar:', err);
            setError('Erro ao salvar função. Verifique os dados.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading && isEditing && !nome) return <div className="loading">Carregando...</div>;

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>{isEditing ? 'Editar Função' : 'Nova Função'}</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Defina os cargos e funções dos colaboradores.</p>
                </div>
                <Link to="/funcoes" className="btn-secondary">
                    <FaArrowLeft /> Voltar
                </Link>
            </div>

            <div className="form-container" style={{ maxWidth: '600px' }}>
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="nome"><FaIdCard style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} /> Nome da Função *</label>
                        <input
                            type="text"
                            id="nome"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                            maxLength={100}
                            placeholder="Ex: Analista de Sistemas"
                        />
                    </div>

                    <div className="form-actions">
                        <Link to="/funcoes" className="btn-secondary">
                            Cancelar
                        </Link>
                        <button type="submit" className="btn-primary" disabled={isLoading}>
                            <FaSave /> {isLoading ? 'Salvando...' : 'Salvar Função'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FuncaoForm;
