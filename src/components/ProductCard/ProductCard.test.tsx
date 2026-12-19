import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../test/testUtils';
import { Product } from '../../types/catalog';
import { ProductCard } from './ProductCard';

const baseProduct: Product = {
  id: 'p-1',
  name: 'Pulseira Riviera',
  description: 'Banhada a ouro 18k',
  categoryId: 'cat-1',
  subcategoryId: 'sub-1',
  imageUrl: 'https://example.com/joia.jpg',
  price: null,
  active: true,
  featured: true,
  createdAt: '2026-12-19T10:00:00.000Z',
};

describe('ProductCard', () => {
  it('exibe "Consulte" quando o preço é opcional (null)', () => {
    renderWithProviders(
      <ProductCard
        product={baseProduct}
        categoryName="Pulseiras"
        subcategoryName="Riviera"
        onSelect={vi.fn()}
      />
    );

    expect(screen.getByText('Pulseira Riviera')).toBeInTheDocument();
    expect(screen.getByText('Consulte')).toBeInTheDocument();
  });

  it('exibe o preço formatado em reais quando informado', () => {
    renderWithProviders(
      <ProductCard
        product={{ ...baseProduct, price: 250 }}
        categoryName="Pulseiras"
        onSelect={vi.fn()}
      />
    );

    expect(screen.getByText(/250,00/)).toBeInTheDocument();
  });
});
