import React, { useState } from 'react';
import styled from 'styled-components';
import { FolderPlus, Plus, Trash2 } from 'lucide-react';
import { Category } from '../../types/catalog';

interface CategoryManagerProps {
  categories: Category[];
  onAddCategory: (name: string) => void;
  onDeleteCategory: (id: string) => void;
  onAddSubcategory: (categoryId: string, name: string) => void;
  onDeleteSubcategory: (categoryId: string, subcategoryId: string) => void;
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const AddCategoryForm = styled.form`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const Input = styled.input`
  flex: 1;
  min-width: 200px;
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.silverLight};
  font-size: 0.94rem;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.gold};
  }
`;

const GoldButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 12px 16px;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.gold};
  color: ${({ theme }) => theme.colors.bgPrimary};
  font-weight: 600;
  font-size: 0.9rem;
`;

const CategoryCard = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const CategoryName = styled.h4`
  font-size: 1.05rem;
`;

const DangerButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 10px;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.dangerBg};
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.78rem;
  font-weight: 500;
`;

const SubList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const SubChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.bgSecondary};
  border: 1px solid rgba(214, 216, 220, 0.2);
  color: ${({ theme }) => theme.colors.silver};
  font-size: 0.8rem;
`;

const ChipRemove = styled.button`
  color: ${({ theme }) => theme.colors.danger};
  display: inline-flex;
  align-items: center;
`;

const SubForm = styled.form`
  display: flex;
  gap: 8px;
`;

export const CategoryManager: React.FC<CategoryManagerProps> = ({
  categories,
  onAddCategory,
  onDeleteCategory,
  onAddSubcategory,
  onDeleteSubcategory,
}) => {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [subInputs, setSubInputs] = useState<Record<string, string>>({});

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    onAddCategory(newCategoryName);
    setNewCategoryName('');
  };

  const handleAddSub = (categoryId: string, e: React.FormEvent) => {
    e.preventDefault();
    const value = subInputs[categoryId] ?? '';
    if (!value.trim()) return;
    onAddSubcategory(categoryId, value);
    setSubInputs((prev) => ({ ...prev, [categoryId]: '' }));
  };

  return (
    <Container>
      <AddCategoryForm onSubmit={handleAddCategory}>
        <Input
          type="text"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          placeholder="Nova categoria (ex: Tornozeleiras)"
          aria-label="Nome da nova categoria"
        />
        <GoldButton type="submit">
          <FolderPlus size={16} />
          <span>Adicionar Categoria</span>
        </GoldButton>
      </AddCategoryForm>

      {categories.map((cat) => (
        <CategoryCard key={cat.id}>
          <CategoryHeader>
            <CategoryName>{cat.name}</CategoryName>
            <DangerButton
              type="button"
              onClick={() => onDeleteCategory(cat.id)}
              aria-label={`Excluir categoria ${cat.name}`}
            >
              <Trash2 size={14} />
              <span>Excluir</span>
            </DangerButton>
          </CategoryHeader>

          <SubList>
            {cat.subcategories.length === 0 ? (
              <span style={{ fontSize: '0.8rem', color: '#9A9EA6' }}>
                Nenhuma subcategoria cadastrada.
              </span>
            ) : (
              cat.subcategories.map((sub) => (
                <SubChip key={sub.id}>
                  <span>{sub.name}</span>
                  <ChipRemove
                    type="button"
                    onClick={() => onDeleteSubcategory(cat.id, sub.id)}
                    aria-label={`Remover subcategoria ${sub.name}`}
                  >
                    <Trash2 size={12} />
                  </ChipRemove>
                </SubChip>
              ))
            )}
          </SubList>

          <SubForm onSubmit={(e) => handleAddSub(cat.id, e)}>
            <Input
              type="text"
              value={subInputs[cat.id] ?? ''}
              onChange={(e) =>
                setSubInputs((prev) => ({ ...prev, [cat.id]: e.target.value }))
              }
              placeholder={`Nova subcategoria em ${cat.name}...`}
              aria-label={`Nova subcategoria em ${cat.name}`}
            />
            <GoldButton type="submit">
              <Plus size={16} />
              <span>Adicionar</span>
            </GoldButton>
          </SubForm>
        </CategoryCard>
      ))}
    </Container>
  );
};
