import React, { useState } from 'react';
import styled from 'styled-components';
import { ChevronDown, ChevronUp, Search, SlidersHorizontal, X } from 'lucide-react';
import { Category } from '../../types/catalog';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategoryId: string;
  selectedSubcategoryId: string;
  searchTerm: string;
  onSelectCategory: (categoryId: string) => void;
  onSelectSubcategory: (subcategoryId: string) => void;
  onSearchChange: (value: string) => void;
}

const FilterContainer = styled.section`
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: 34px;
`;

const TopRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
    justify-content: center;
  }
`;

const SearchBox = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 520px;
`;

const SearchIcon = styled(Search)`
  position: absolute;
  left: 16px;
  color: ${({ theme }) => theme.colors.gold};
  pointer-events: none;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 42px 12px 44px;
  border-radius: ${({ theme }) => theme.radii.full};
  border: 1px solid rgba(212, 175, 55, 0.28);
  background: rgba(17, 17, 21, 0.85);
  color: ${({ theme }) => theme.colors.silverLight};
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.silverMuted};
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.gold};
    box-shadow: ${({ theme }) => theme.shadows.goldGlow};
  }
`;

const ClearButton = styled.button`
  position: absolute;
  right: 14px;
  color: ${({ theme }) => theme.colors.silverMuted};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: ${({ theme }) => theme.colors.gold};
  }
`;

const MobileToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 12px 16px;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgCard};
  color: ${({ theme }) => theme.colors.goldLight};
  font-size: 0.88rem;
  font-weight: 500;

  @media (min-width: 640px) {
    display: none;
  }
`;

const MobileToggleLeft = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

const NavPanel = styled.div<{ $openMobile: boolean }>`
  display: ${({ $openMobile }) => ($openMobile ? 'block' : 'none')};
  border-top: 1px solid rgba(212, 175, 55, 0.2);
  border-bottom: 1px solid rgba(212, 175, 55, 0.2);
  padding: 16px 8px;
  background: linear-gradient(
    90deg,
    rgba(212, 175, 55, 0) 0%,
    rgba(212, 175, 55, 0.04) 50%,
    rgba(212, 175, 55, 0) 100%
  );

  @media (min-width: 640px) {
    display: block;
    padding: 18px 12px;
  }
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;

  @media (min-width: 640px) {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 6px 22px;
  }
`;

const CategoryLink = styled.button<{ $active: boolean }>`
  position: relative;
  padding: 8px 6px;
  text-align: center;
  font-size: 0.78rem;
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme, $active }) =>
    $active ? theme.colors.goldLight : theme.colors.silver};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.gold};
  }

  &::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 2px;
    width: ${({ $active }) => ($active ? '70%' : '0%')};
    height: 1.5px;
    background: linear-gradient(
      90deg,
      transparent,
      ${({ theme }) => theme.colors.gold},
      transparent
    );
    transform: translateX(-50%);
    transition: width 0.25s ease;
  }

  &:hover::after {
    width: 55%;
  }
`;

const SubcategorySection = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding-top: 2px;
`;

const SubcategoryChip = styled.button<{ $active: boolean }>`
  padding: 6px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 0.78rem;
  letter-spacing: 0.04em;
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? theme.colors.gold : 'rgba(214, 216, 220, 0.14)'};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.goldMuted : 'rgba(22, 22, 27, 0.7)'};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.goldLight : theme.colors.silverMuted};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.goldBorder};
    color: ${({ theme }) => theme.colors.silverLight};
  }
`;

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategoryId,
  selectedSubcategoryId,
  searchTerm,
  onSelectCategory,
  onSelectSubcategory,
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeCategory = categories.find((cat) => cat.id === selectedCategoryId);

  const handleSelectCat = (id: string) => {
    onSelectCategory(id);
    onSelectSubcategory('all');
    setMobileMenuOpen(false);
  };

  return (
    <FilterContainer aria-label="Filtros do catálogo">
      <TopRow>
        <SearchBox>
          <SearchIcon size={17} />
          <SearchInput
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar joias por nome ou descrição..."
            aria-label="Buscar joias"
          />
          {searchTerm && (
            <ClearButton
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpar busca"
            >
              <X size={16} />
            </ClearButton>
          )}
        </SearchBox>

        <MobileToggle
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
        >
          <MobileToggleLeft>
            <SlidersHorizontal size={15} />
            <span>
              Categoria: {activeCategory ? activeCategory.name : 'Todas as Joias'}
            </span>
          </MobileToggleLeft>
          {mobileMenuOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </MobileToggle>
      </TopRow>

      <NavPanel $openMobile={mobileMenuOpen}>
        <CategoryGrid role="tablist" aria-label="Categorias">
          <CategoryLink
            type="button"
            $active={selectedCategoryId === 'all'}
            onClick={() => handleSelectCat('all')}
          >
            Todas
          </CategoryLink>
          {categories.map((category) => (
            <CategoryLink
              key={category.id}
              type="button"
              $active={selectedCategoryId === category.id}
              onClick={() => handleSelectCat(category.id)}
            >
              {category.name}
            </CategoryLink>
          ))}
        </CategoryGrid>
      </NavPanel>

      {activeCategory && activeCategory.subcategories.length > 0 && (
        <SubcategorySection aria-label="Subcategorias">
          <SubcategoryChip
            type="button"
            $active={selectedSubcategoryId === 'all'}
            onClick={() => onSelectSubcategory('all')}
          >
            Todas em {activeCategory.name}
          </SubcategoryChip>
          {activeCategory.subcategories.map((sub) => (
            <SubcategoryChip
              key={sub.id}
              type="button"
              $active={selectedSubcategoryId === sub.id}
              onClick={() => onSelectSubcategory(sub.id)}
            >
              {sub.name}
            </SubcategoryChip>
          ))}
        </SubcategorySection>
      )}
    </FilterContainer>
  );
};
