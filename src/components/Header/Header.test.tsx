import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../test/testUtils';
import { Header } from './Header';

describe('Header', () => {
  it('renderiza o nome da loja e alterna para o modo Admin', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();

    renderWithProviders(
      <Header storeName="Darlene Joias" isAdminView={false} onToggleView={onToggle} />
    );

    expect(screen.getByText('Darlene Joias')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /admin/i }));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
