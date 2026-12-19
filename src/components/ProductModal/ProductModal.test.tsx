import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../test/testUtils';
import { ProductModal } from './ProductModal';

describe('ProductModal', () => {
  it('gera link do WhatsApp contendo o nome da joia', () => {
    renderWithProviders(
      <ProductModal
        product={{
          id: 'p-2',
          name: 'Brinco Argola Dourada',
          description: 'Cravejado em zircônia',
          categoryId: 'cat-brincos',
          subcategoryId: '',
          imageUrl: 'https://example.com/brinco.jpg',
          price: null,
          active: true,
          featured: true,
          createdAt: '2026-12-19T10:00:00.000Z',
        }}
        categoryName="Brincos"
        whatsappNumber="5511999999999"
        onClose={vi.fn()}
      />
    );

    const link = screen.getByRole('link', { name: /consultar no whatsapp/i });
    expect(link).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/5511999999999?text=')
    );
    expect(link.getAttribute('href')).toContain(
      encodeURIComponent('Brinco Argola Dourada')
    );
  });
});
