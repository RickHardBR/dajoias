import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/testUtils';
import { AdminPanel } from './AdminPanel';

describe('AdminPanel', () => {
  it('autentica com PIN padrão e exibe as abas de gestão', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AdminPanel />);

    await user.type(screen.getByLabelText(/pin de acesso/i), '1234');
    await user.click(screen.getByRole('button', { name: /entrar no admin/i }));

    expect(screen.getByText(/cadastrar nova joia/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /categorias/i })).toBeInTheDocument();
  });
});
