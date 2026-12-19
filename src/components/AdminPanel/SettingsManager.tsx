import React, { useState } from 'react';
import styled from 'styled-components';
import { Save } from 'lucide-react';
import { StoreSettings } from '../../types/catalog';

interface SettingsManagerProps {
  settings: StoreSettings;
  onSave: (settings: StoreSettings) => void;
}

const Card = styled.form`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 0.84rem;
  color: ${({ theme }) => theme.colors.goldLight};
  font-weight: 500;
`;

const Input = styled.input`
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.silverLight};
  font-size: 0.95rem;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.gold};
  }
`;

const Helper = styled.span`
  font-size: 0.76rem;
  color: ${({ theme }) => theme.colors.silverMuted};
`;

const SaveButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 18px;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.gold};
  color: ${({ theme }) => theme.colors.bgPrimary};
  font-weight: 600;
  font-size: 0.95rem;
`;

const SuccessMsg = styled.p`
  color: ${({ theme }) => theme.colors.success};
  font-size: 0.86rem;
`;

export const SettingsManager: React.FC<SettingsManagerProps> = ({
  settings,
  onSave,
}) => {
  const [storeName, setStoreName] = useState(settings.storeName);
  const [whatsappNumber, setWhatsappNumber] = useState(settings.whatsappNumber);
  const [adminPin, setAdminPin] = useState(settings.adminPin);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...settings,
      storeName: storeName.trim() || 'Darlene Joias',
      whatsappNumber: whatsappNumber.replace(/\D/g, '') || '5511999999999',
      adminPin: adminPin.trim() || '1234',
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <Card onSubmit={handleSubmit}>
      <h3>Configurações da Loja</h3>

      <Field>
        <Label htmlFor="settings-name">Nome da Loja</Label>
        <Input
          id="settings-name"
          type="text"
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
        />
      </Field>

      <Field>
        <Label htmlFor="settings-whatsapp">WhatsApp para Consultas</Label>
        <Input
          id="settings-whatsapp"
          type="tel"
          value={whatsappNumber}
          onChange={(e) => setWhatsappNumber(e.target.value)}
          placeholder="5511999999999"
        />
        <Helper>Informe DDI + DDD + número (apenas dígitos, ex: 5511999999999).</Helper>
      </Field>

      <Field>
        <Label htmlFor="settings-pin">PIN de Acesso ao Admin</Label>
        <Input
          id="settings-pin"
          type="text"
          inputMode="numeric"
          value={adminPin}
          onChange={(e) => setAdminPin(e.target.value)}
        />
      </Field>

      {saved && <SuccessMsg>Configurações salvas com sucesso!</SuccessMsg>}

      <SaveButton type="submit">
        <Save size={17} />
        <span>Salvar Configurações</span>
      </SaveButton>
    </Card>
  );
};
