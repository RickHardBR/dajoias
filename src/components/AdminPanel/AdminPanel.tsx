import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Eye,
  EyeOff,
  FolderTree,
  Gem,
  LogOut,
  Pencil,
  Settings,
  Star,
  Trash2,
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { Product } from '../../types/catalog';
import { formatPrice } from '../../utils/formatters';
import { AdminLogin } from './AdminLogin';
import { CategoryManager } from './CategoryManager';
import { ProductForm } from './ProductForm';
import { SettingsManager } from './SettingsManager';

type AdminTab = 'products' | 'categories' | 'settings';
type FeaturedFilter = 'all' | 'featured' | 'not_featured';

const EVEN_LIMIT_OPTIONS = [2, 4, 6, 8, 10, 12, 16, 20];

const Container = styled.main`
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px 16px 64px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
`;

const TabsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;

const TabButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 12px 10px;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.gold : theme.colors.goldBorder)};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.gold : theme.colors.bgCard};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.bgPrimary : theme.colors.silver};
  font-weight: 600;
  font-size: 0.84rem;
`;

const LogoutButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  color: ${({ theme }) => theme.colors.silverMuted};
  font-size: 0.82rem;

  &:hover {
    color: ${({ theme }) => theme.colors.gold};
    border-color: ${({ theme }) => theme.colors.gold};
  }
`;

const ProductList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CurationBar = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const CurationRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const CurationLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.86rem;
  color: ${({ theme }) => theme.colors.goldLight};
  font-weight: 500;
`;

const LimitSelect = styled.select`
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.silverLight};
  font-size: 0.88rem;
  outline: none;
`;

const FilterPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const FilterChip = styled.button<{ $active: boolean }>`
  padding: 7px 12px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.gold : theme.colors.goldBorder)};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.gold : theme.colors.bgSecondary};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.bgPrimary : theme.colors.silver};
`;

const CurationAlert = styled.div<{ $variant: 'warning' | 'ok' }>`
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid
    ${({ theme, $variant }) =>
      $variant === 'ok' ? 'rgba(37, 211, 102, 0.35)' : theme.colors.gold};
  background: ${({ $variant }) =>
    $variant === 'ok'
      ? 'rgba(37, 211, 102, 0.08)'
      : 'rgba(212, 175, 55, 0.12)'};
  color: ${({ theme, $variant }) =>
    $variant === 'ok' ? theme.colors.silverLight : theme.colors.goldLight};
  font-size: 0.84rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const QuickAdjustButton = styled.button`
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.gold};
  color: ${({ theme }) => theme.colors.bgPrimary};
  font-weight: 600;
  font-size: 0.78rem;
  white-space: nowrap;
`;

const ProductRow = styled.div<{ $inactive: boolean }>`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  opacity: ${({ $inactive }) => ($inactive ? 0.58 : 1)};
`;

const Thumb = styled.img`
  width: 68px;
  height: 68px;
  border-radius: ${({ theme }) => theme.radii.sm};
  object-fit: cover;
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
`;

const ProductInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const ProductName = styled.h4`
  font-size: 0.96rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ProductMeta = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.silverMuted};
`;

const RowActions = styled.div`
  display: flex;
  gap: 6px;
  flex-shrink: 0;
`;

const IconAction = styled.button<{ $danger?: boolean; $highlight?: boolean }>`
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme, $danger, $highlight }) =>
    $danger
      ? theme.colors.dangerBg
      : $highlight
        ? theme.colors.goldMuted
        : theme.colors.bgSecondary};
  color: ${({ theme, $danger, $highlight }) =>
    $danger
      ? theme.colors.danger
      : $highlight
        ? theme.colors.gold
        : theme.colors.silverMuted};
  border: 1px solid
    ${({ theme, $danger, $highlight }) =>
      $danger
        ? 'rgba(224, 90, 90, 0.35)'
        : $highlight
          ? theme.colors.gold
          : theme.colors.goldBorder};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const AdminPanel: React.FC = () => {
  const {
    categories,
    products,
    settings,
    addCategory,
    deleteCategory,
    addSubcategory,
    deleteSubcategory,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductActive,
    toggleProductFeatured,
    updateSettings,
  } = useCatalog();

  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [featuredFilter, setFeaturedFilter] = useState<FeaturedFilter>('all');

  if (!authenticated) {
    return (
      <Container>
        <AdminLogin
          expectedPin={settings.adminPin}
          onSuccess={() => setAuthenticated(true)}
        />
      </Container>
    );
  }

  const getCategoryName = (catId: string) =>
    categories.find((c) => c.id === catId)?.name ?? 'Sem categoria';

  const featuredCount = products.filter((p) => p.active && p.featured).length;
  const displayedOnHome = Math.min(
    settings.homeLimit,
    featuredCount - (featuredCount % 2)
  );
  const missingForLimit = Math.max(0, settings.homeLimit - featuredCount);
  const excessOverLimit = Math.max(0, featuredCount - settings.homeLimit);
  const nextEvenOption = EVEN_LIMIT_OPTIONS.find((n) => n >= featuredCount);
  const prevEvenOption = [...EVEN_LIMIT_OPTIONS]
    .reverse()
    .find((n) => n <= featuredCount);

  const filteredAdminProducts = products.filter((product) => {
    if (featuredFilter === 'featured') return product.featured;
    if (featuredFilter === 'not_featured') return !product.featured;
    return true;
  });

  return (
    <Container>
      <TopBar>
        <h2>Painel Administrativo</h2>
        <LogoutButton type="button" onClick={() => setAuthenticated(false)}>
          <LogOut size={15} />
          <span>Sair</span>
        </LogoutButton>
      </TopBar>

      <TabsRow role="tablist" aria-label="Abas do painel administrativo">
        <TabButton
          type="button"
          $active={activeTab === 'products'}
          onClick={() => setActiveTab('products')}
        >
          <Gem size={16} />
          <span>Joias ({products.length})</span>
        </TabButton>
        <TabButton
          type="button"
          $active={activeTab === 'categories'}
          onClick={() => setActiveTab('categories')}
        >
          <FolderTree size={16} />
          <span>Categorias</span>
        </TabButton>
        <TabButton
          type="button"
          $active={activeTab === 'settings'}
          onClick={() => setActiveTab('settings')}
        >
          <Settings size={16} />
          <span>Config.</span>
        </TabButton>
      </TabsRow>

      {activeTab === 'products' && (
        <>
          <ProductForm
            categories={categories}
            editingProduct={editingProduct}
            onSave={(data) => {
              if (editingProduct) {
                updateProduct(editingProduct.id, data);
                setEditingProduct(null);
              } else {
                addProduct(data);
              }
            }}
            onCancelEdit={() => setEditingProduct(null)}
          />

          <CurationBar>
            <CurationRow>
              <CurationLabel htmlFor="home-limit-select">
                <span>Peças na tela principal (número par):</span>
                <LimitSelect
                  id="home-limit-select"
                  value={settings.homeLimit}
                  onChange={(e) =>
                    updateSettings({
                      ...settings,
                      homeLimit: Number(e.target.value),
                    })
                  }
                >
                  {EVEN_LIMIT_OPTIONS.map((num) => (
                    <option key={num} value={num}>
                      {num} peças
                    </option>
                  ))}
                </LimitSelect>
              </CurationLabel>

              <span style={{ fontSize: '0.8rem', color: '#9A9EA6' }}>
                Exibindo {displayedOnHome} de {settings.homeLimit} na tela principal
              </span>
            </CurationRow>

            {featuredCount === settings.homeLimit ? (
              <CurationAlert $variant="ok" role="status">
                <span>
                  Tela principal equilibrada: {featuredCount} de {settings.homeLimit}{' '}
                  peças ativas selecionadas (número par).
                </span>
              </CurationAlert>
            ) : missingForLimit > 0 ? (
              <CurationAlert $variant="warning" role="alert">
                <span>
                  Você marcou {featuredCount} peça(s), mas o limite é{' '}
                  {settings.homeLimit}. Escolha mais {missingForLimit} peça(s) para
                  completar {settings.homeLimit}
                  {prevEvenOption
                    ? ` ou ajuste o limite para ${prevEvenOption}.`
                    : '.'}{' '}
                  (Atualmente a vitrine força número par e exibe {displayedOnHome}.)
                </span>
                {prevEvenOption && prevEvenOption !== settings.homeLimit && (
                  <QuickAdjustButton
                    type="button"
                    onClick={() =>
                      updateSettings({ ...settings, homeLimit: prevEvenOption })
                    }
                  >
                    Ajustar para {prevEvenOption} peças
                  </QuickAdjustButton>
                )}
              </CurationAlert>
            ) : (
              <CurationAlert $variant="warning" role="alert">
                <span>
                  Você marcou {featuredCount} peças, mas o limite é{' '}
                  {settings.homeLimit}. Retire {excessOverLimit} peça(s) da tela
                  principal
                  {nextEvenOption
                    ? ` ou aumente o limite para ${nextEvenOption} peças${
                        nextEvenOption > featuredCount
                          ? ` (e escolha mais ${nextEvenOption - featuredCount})`
                          : ''
                      }.`
                    : '.'}
                </span>
                {nextEvenOption && nextEvenOption !== settings.homeLimit && (
                  <QuickAdjustButton
                    type="button"
                    onClick={() =>
                      updateSettings({ ...settings, homeLimit: nextEvenOption })
                    }
                  >
                    Aumentar para {nextEvenOption} peças
                  </QuickAdjustButton>
                )}
              </CurationAlert>
            )}

            <FilterPills aria-label="Filtrar joias da tela principal">
              <FilterChip
                type="button"
                $active={featuredFilter === 'all'}
                onClick={() => setFeaturedFilter('all')}
              >
                Todas ({products.length})
              </FilterChip>
              <FilterChip
                type="button"
                $active={featuredFilter === 'featured'}
                onClick={() => setFeaturedFilter('featured')}
              >
                Na Tela Principal ({products.filter((p) => p.featured).length})
              </FilterChip>
              <FilterChip
                type="button"
                $active={featuredFilter === 'not_featured'}
                onClick={() => setFeaturedFilter('not_featured')}
              >
                Fora da Tela Principal ({products.filter((p) => !p.featured).length})
              </FilterChip>
            </FilterPills>
          </CurationBar>

          <ProductList aria-label="Joias cadastradas">
            {filteredAdminProducts.map((product) => (
              <ProductRow key={product.id} $inactive={!product.active}>
                <Thumb src={product.imageUrl} alt={product.name} />
                <ProductInfo>
                  <ProductName>{product.name}</ProductName>
                  <ProductMeta>
                    {getCategoryName(product.categoryId)} • {formatPrice(product.price)}
                    {product.featured ? ' • Tela Principal' : ''}
                    {!product.active ? ' • Oculto' : ''}
                  </ProductMeta>
                </ProductInfo>
                <RowActions>
                  <IconAction
                    type="button"
                    $highlight={product.featured}
                    onClick={() => toggleProductFeatured(product.id)}
                    aria-label={
                      product.featured
                        ? `Remover ${product.name} da tela principal`
                        : `Exibir ${product.name} na tela principal`
                    }
                    title={
                      product.featured
                        ? 'Na tela principal (clique para remover)'
                        : 'Exibir na tela principal'
                    }
                  >
                    <Star
                      size={15}
                      fill={product.featured ? 'currentColor' : 'none'}
                    />
                  </IconAction>
                  <IconAction
                    type="button"
                    onClick={() => setEditingProduct(product)}
                    aria-label={`Editar ${product.name}`}
                  >
                    <Pencil size={15} />
                  </IconAction>
                  <IconAction
                    type="button"
                    onClick={() => toggleProductActive(product.id)}
                    aria-label={
                      product.active
                        ? `Ocultar ${product.name}`
                        : `Exibir ${product.name}`
                    }
                  >
                    {product.active ? <Eye size={15} /> : <EyeOff size={15} />}
                  </IconAction>
                  <IconAction
                    type="button"
                    $danger
                    onClick={() => deleteProduct(product.id)}
                    aria-label={`Excluir ${product.name}`}
                  >
                    <Trash2 size={15} />
                  </IconAction>
                </RowActions>
              </ProductRow>
            ))}
          </ProductList>
        </>
      )}

      {activeTab === 'categories' && (
        <CategoryManager
          categories={categories}
          onAddCategory={addCategory}
          onDeleteCategory={deleteCategory}
          onAddSubcategory={addSubcategory}
          onDeleteSubcategory={deleteSubcategory}
        />
      )}

      {activeTab === 'settings' && (
        <SettingsManager settings={settings} onSave={updateSettings} />
      )}
    </Container>
  );
};
