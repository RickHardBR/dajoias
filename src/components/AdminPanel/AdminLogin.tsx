import React, { useState } from 'react';
import styled from 'styled-components';
import { Lock } from 'lucide-react';

interface AdminLoginProps {
  expectedPin: string;
  onSuccess: () => void;
}

const Wrapper = styled.section`
  max-width: 420px;
  margin: 48px auto;
  padding: 28px 22px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  box-shadow: ${({ theme }) => theme.shadows.card};
  text-align: center;
`;

const IconCircle = styled.div`
  width: 54px;
  height: 54px;
  margin: 0 auto 14px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.goldMuted};
  border: 1px solid ${({ theme }) => theme.colors.gold};
  color: ${({ theme }) => theme.colors.gold};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Title = styled.h2`
  font-size: 1.35rem;
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  font-size: 0.86rem;
  color: ${({ theme }) => theme.colors.silverMuted};
  margin-bottom: 20px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PinInput = styled.input`
  width: 100%;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.silverLight};
  font-size: 1.1rem;
  text-align: center;
  letter-spacing: 0.25em;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.gold};
  }
`;

const SubmitButton = styled.button`
  padding: 13px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.gold};
  color: ${({ theme }) => theme.colors.bgPrimary};
  font-weight: 600;
  font-size: 0.95rem;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.92;
  }
`;

const ErrorText = styled.p`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.84rem;
`;

const Hint = styled.p`
  margin-top: 14px;
  font-size: 0.76rem;
  color: ${({ theme }) => theme.colors.silverMuted};
`;

export const AdminLogin: React.FC<AdminLoginProps> = ({ expectedPin, onSuccess }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === expectedPin) {
      setError('');
      onSuccess();
    } else {
      setError('PIN incorreto. Tente novamente.');
    }
  };

  return (
    <Wrapper>
      <IconCircle aria-hidden="true">
        <Lock size={22} />
      </IconCircle>
      <Title>Painel Administrativo</Title>
      <Subtitle>Digite o PIN de acesso para gerenciar o catálogo pelo celular ou computador.</Subtitle>

      <Form onSubmit={handleSubmit}>
        <PinInput
          type="password"
          inputMode="numeric"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder="••••"
          aria-label="PIN de acesso"
        />
        {error && <ErrorText role="alert">{error}</ErrorText>}
        <SubmitButton type="submit">Entrar no Admin</SubmitButton>
      </Form>

      <Hint>PIN padrão inicial: 1234 (pode ser alterado em Configurações)</Hint>
    </Wrapper>
  );
};
