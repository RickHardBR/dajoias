import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { INITIAL_CATEGORIES } from '../../data/initialData';
import { renderWithProviders } from '../../test/testUtils';
import { CategoryFilter } from './CategoryFilter';

describe('CategoryFilter', () => {
  it('renderiza categorias e dispara seleção', async () => {
    const user = userEvent.setup();
    const onSelectCategory = vi.fn();

    renderWithProviders(
      <CategoryFilter
        categories={INITIAL_CATEGORIES}
        selectedCategoryId="all"
        selectedSubcategoryId="all"
        searchTerm=""
        onSelectCategory={onSelectCategory}
        onSelectSubcategory={vi.fn()}
        onSearchChange={vi.fn()}
      />
    );

    await user.click(screen.getByRole('button', { name: /categoria:/i }));
    await user.click(screen.getByRole('button', { name: 'Pulseiras' }));
    expect(onSelectCategory).toHaveBeenCalledWith('cat-pulseiras');
  });
});
