import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { FaUser, FaIdCard, FaBuilding, FaBriefcase, FaCamera, FaSave, FaArrowLeft } from 'react-icons/fa';

const ColaboradorForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        nome: '',
        cartaoPonto: '',
        departamentoId: '',
        funcaoId: '',
        ativo: true
    });
    const [imagem, setImagem] = useState(null);
    const [fotoAtual, setFotoAtual] = useState(null);
    const [departamentos, setDepartamentos] = useState([]);
    const [funcoes, setFuncoes] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDependencies();
        if (isEditing) {
            fetchColaborador();
        }
    }, [id]);

    const fetchDependencies = async () => {
        try {
            const [deptRes, funcRes] = await Promise.all([
                api.get('/Departamentos'),
                api.get('/Funcoes')
            ]);
            setDepartamentos(deptRes.data);
            setFuncoes(funcRes.data);
        } catch (err) {
            console.error('Erro ao carregar dependências:', err);
            setError('Erro ao carregar departamentos ou funções.');
        }
    };

    const fetchColaborador = async () => {
        try {
            setIsLoading(true);
            const response = await api.get(`/Colaboradores/${id}`);
            const data = response.data;
            setFormData({
                nome: data.nome,
                cartaoPonto: data.cartaoPonto,
                departamentoId: data.departamentoId,
                funcaoId: data.funcaoId,
                ativo: data.ativo
            });
            setFotoAtual(data.foto);
        } catch (err) {
            console.error('Erro ao buscar colaborador:', err);
            setError('Erro ao carregar dados do colaborador.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImagem(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const data = new FormData();
        data.append('Nome', formData.nome);
        data.append('CartaoPonto', formData.cartaoPonto);
        data.append('DepartamentoId', formData.departamentoId);
        data.append('FuncaoId', formData.funcaoId);

        if (isEditing) {
            data.append('Ativo', formData.ativo);
        }

        if (imagem) {
            data.append('imagem', imagem);
        }

        try {
            if (isEditing) {
                await api.put(`/Colaboradores/${id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/Colaboradores', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            navigate('/colaboradores');
        } catch (err) {
            console.error('Erro ao salvar:', err);
            setError('Erro ao salvar colaborador. Verifique os dados.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading && isEditing && !formData.nome) return <div className="loading">Carregando...</div>;

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1>{isEditing ? 'Editar Colaborador' : 'Novo Colaborador'}</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Preencha os dados abaixo para {isEditing ? 'atualizar' : 'cadastrar'} um colaborador.</p>
                </div>
                <Link to="/colaboradores" className="btn-secondary">
                    <FaArrowLeft /> Voltar
                </Link>
            </div>

            <div className="form-container" style={{ maxWidth: '900px' }}>
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                        {/* Coluna da Esquerda - Dados Pessoais */}
                        <div>
                            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem', color: 'var(--color-primary)' }}>
                                Dados Pessoais
                            </h3>

                            <div className="form-group">
                                <label htmlFor="nome"><FaUser style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} /> Nome Completo *</label>
                                <input
                                    type="text"
                                    id="nome"
                                    name="nome"
                                    value={formData.nome}
                                    onChange={handleChange}
                                    required
                                    maxLength={100}
                                    placeholder="Ex: João da Silva"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="cartaoPonto"><FaIdCard style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} /> Cartão Ponto *</label>
                                <input
                                    type="text"
                                    id="cartaoPonto"
                                    name="cartaoPonto"
                                    value={formData.cartaoPonto}
                                    onChange={handleChange}
                                    required
                                    maxLength={20}
                                    placeholder="Ex: 123456"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="departamentoId"><FaBuilding style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} /> Departamento *</label>
                                <select
                                    id="departamentoId"
                                    name="departamentoId"
                                    value={formData.departamentoId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Selecione...</option>
                                    {departamentos.map(dept => (
                                        <option key={dept.id} value={dept.id}>{dept.nome}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="funcaoId"><FaBriefcase style={{ marginRight: '0.5rem', color: 'var(--color-accent)' }} /> Função *</label>
                                <select
                                    id="funcaoId"
                                    name="funcaoId"
                                    value={formData.funcaoId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Selecione...</option>
                                    {funcoes.map(func => (
                                        <option key={func.id} value={func.id}>{func.nome}</option>
                                    ))}
                                </select>
                            </div>

                            {isEditing && (
                                <div className="form-group" style={{ marginTop: '1rem' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-bg)' }}>
                                        <input
                                            type="checkbox"
                                            name="ativo"
                                            checked={formData.ativo}
                                            onChange={handleChange}
                                            style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--color-success)' }}
                                        />
                                        <span style={{ fontWeight: '600', color: formData.ativo ? 'var(--color-success)' : 'var(--color-text-muted)' }}>
                                            {formData.ativo ? 'Colaborador Ativo' : 'Colaborador Inativo'}
                                        </span>
                                    </label>
                                </div>
                            )}
                        </div>

                        {/* Coluna da Direita - Foto */}
                        <div>
                            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem', color: 'var(--color-primary)' }}>
                                Foto de Identificação
                            </h3>

                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '2rem',
                                border: '2px dashed var(--color-border)',
                                borderRadius: 'var(--radius-lg)',
                                backgroundColor: 'var(--color-bg)',
                                transition: 'all 0.3s'
                            }}>
                                <div style={{
                                    width: '180px',
                                    height: '180px',
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    marginBottom: '1.5rem',
                                    border: '4px solid white',
                                    boxShadow: 'var(--shadow-md)',
                                    backgroundColor: '#e2e8f0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {imagem ? (
                                        <img
                                            src={URL.createObjectURL(imagem)}
                                            alt="Preview"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    ) : fotoAtual ? (
                                        <img
                                            src={`data:image/jpeg;base64,${fotoAtual}`}
                                            alt="Atual"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <FaUser style={{ fontSize: '4rem', color: '#94a3b8' }} />
                                    )}
                                </div>

                                <label htmlFor="imagem" className="btn-secondary" style={{ cursor: 'pointer', width: '100%', justifyContent: 'center' }}>
                                    <FaCamera /> {imagem || fotoAtual ? 'Alterar Foto' : 'Adicionar Foto'}
                                </label>
                                <input
                                    type="file"
                                    id="imagem"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    style={{ display: 'none' }}
                                />
                                <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                                    Formatos aceitos: JPG, PNG. Máx: 5MB.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="form-actions">
                        <Link to="/colaboradores" className="btn-secondary">
                            Cancelar
                        </Link>
                        <button type="submit" className="btn-primary" disabled={isLoading}>
                            <FaSave /> {isLoading ? 'Salvando...' : 'Salvar Colaborador'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ColaboradorForm;
