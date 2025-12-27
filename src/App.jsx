import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Departamentos
import DepartamentosList from './pages/Departamentos/DepartamentosList';
import DepartamentoForm from './pages/Departamentos/DepartamentoForm';

// Funções
import FuncoesList from './pages/Funcoes/FuncoesList';
import FuncaoForm from './pages/Funcoes/FuncaoForm';

// Colaboradores
import ColaboradoresList from './pages/Colaboradores/ColaboradoresList';
import ColaboradorForm from './pages/Colaboradores/ColaboradorForm';

// Refeições
import RefeicoesList from './pages/Refeicoes/RefeicoesList';

// Usuários
import UsuariosList from './pages/Usuarios/UsuariosList';
import UsuarioForm from './pages/Usuarios/UsuarioForm';
import JustificativasList from './pages/Justificativas/JustificativasList';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />

            {/* Rotas de Departamentos */}
            <Route path="/departamentos" element={<DepartamentosList />} />
            <Route path="/departamentos/novo" element={<DepartamentoForm />} />
            <Route path="/departamentos/editar/:id" element={<DepartamentoForm />} />

            {/* Rotas de Funções */}
            <Route path="/funcoes" element={<FuncoesList />} />
            <Route path="/funcoes/nova" element={<FuncaoForm />} />
            <Route path="/funcoes/editar/:id" element={<FuncaoForm />} />

            {/* Rotas de Colaboradores */}
            <Route path="/colaboradores" element={<ColaboradoresList />} />
            <Route path="/colaboradores/novo" element={<ColaboradorForm />} />
            <Route path="/colaboradores/editar/:id" element={<ColaboradorForm />} />

            {/* Rotas de Refeições */}
            <Route path="/refeicoes" element={<RefeicoesList />} />

            {/* Rotas de Usuários */}
            <Route path="/usuarios" element={<UsuariosList />} />
            <Route path="/usuarios/novo" element={<UsuarioForm />} />
            <Route path="/usuarios/editar/:id" element={<UsuarioForm />} />

            <Route path="/justificativas" element={<JustificativasList />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
