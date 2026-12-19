import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import { Sparkles } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { Product } from '../../types/catalog';
import { CategoryFilter } from '../CategoryFilter/CategoryFilter';
import { ProductCard } from '../ProductCard/ProductCard';
import { ProductModal } from '../ProductModal/ProductModal';

const MainContainer = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 28px 20px 64px;
`;

const HeroSection = styled.section`
  text-align: center;
  margin-bottom: 32px;
  padding: 28px 18px;
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: linear-gradient(
    180deg,
    rgba(212, 175, 55, 0.08) 0%,
    rgba(17, 17, 21, 0.9) 100%
  );
`;

const HeroBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.goldMuted};
  color: ${({ theme }) => theme.colors.goldLight};
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-bottom: 12px;
`;

const HeroTitle = styled.h2`
  font-size: 1.7rem;
  margin-bottom: 8px;

  @media (min-width: 640px) {
    font-size: 2.2rem;
  }
`;

const HeroText = styled.p`
  max-width: 580px;
  margin: 0 auto;
  color: ${({ theme }) => theme.colors.silver};
  font-size: 0.92rem;
`;

const ProductsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 20px;

  @media (min-width: 520px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 900px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 56px 20px;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px dashed ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.silverMuted};
`;

export const CatalogView: React.FC = () => {
  const { categories, products, settings } = useCatalog();
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categoryMap = useMemo(() => {
    const map = new Map<string, { name: string; subMap: Map<string, string> }>();
    categories.forEach((cat) => {
      const subMap = new Map<string, string>();
      cat.subcategories.forEach((sub) => subMap.set(sub.id, sub.name));
      map.set(cat.id, { name: cat.name, subMap });
    });
    return map;
  }, [categories]);

  const isHomeView = selectedCategoryId === 'all' && !searchTerm.trim();

  const visibleProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const filtered = products.filter((product) => {
      if (!product.active) return false;
      if (isHomeView && !product.featured) return false;
      if (selectedCategoryId !== 'all' && product.categoryId !== selectedCategoryId) {
        return false;
      }
      if (
        selectedSubcategoryId !== 'all' &&
        product.subcategoryId !== selectedSubcategoryId
      ) {
        return false;
      }
      if (query) {
        const matchName = product.name.toLowerCase().includes(query);
        const matchDesc = product.description.toLowerCase().includes(query);
        if (!matchName && !matchDesc) return false;
      }
      return true;
    });

    if (isHomeView) {
      const capped = filtered.slice(0, settings.homeLimit);
      const evenCount = capped.length - (capped.length % 2);
      return capped.slice(0, evenCount);
    }
    return filtered;
  }, [
    products,
    selectedCategoryId,
    selectedSubcategoryId,
    searchTerm,
    isHomeView,
    settings.homeLimit,
  ]);

  const selectedCategoryInfo = selectedProduct
    ? categoryMap.get(selectedProduct.categoryId)
    : undefined;

  return (
    <MainContainer>
      <HeroSection>
        <HeroBadge>
          <Sparkles size={13} />
          <span>Coleção Selecionada</span>
        </HeroBadge>
        <HeroTitle>Elegância em Cada Detalhe</HeroTitle>
        <HeroText>
          Explore nossas pulseiras, brincos, correntes, anéis e conjuntos exclusivos.
          Toque em qualquer peça para ver os detalhes ou consultar no WhatsApp.
        </HeroText>
      </HeroSection>

      <CategoryFilter
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        selectedSubcategoryId={selectedSubcategoryId}
        searchTerm={searchTerm}
        onSelectCategory={setSelectedCategoryId}
        onSelectSubcategory={setSelectedSubcategoryId}
        onSearchChange={setSearchTerm}
      />

      {visibleProducts.length === 0 ? (
        <EmptyState>
          Nenhuma joia encontrada com os filtros atuais.
        </EmptyState>
      ) : (
        <ProductsGrid aria-label="Lista de joias">
          {visibleProducts.map((product) => {
            const catInfo = categoryMap.get(product.categoryId);
            return (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={catInfo?.name ?? 'Joias'}
                subcategoryName={catInfo?.subMap.get(product.subcategoryId)}
                onSelect={setSelectedProduct}
              />
            );
          })}
        </ProductsGrid>
      )}

      <ProductModal
        product={selectedProduct}
        categoryName={selectedCategoryInfo?.name ?? 'Joias'}
        subcategoryName={
          selectedProduct
            ? selectedCategoryInfo?.subMap.get(selectedProduct.subcategoryId)
            : undefined
        }
        whatsappNumber={settings.whatsappNumber}
        onClose={() => setSelectedProduct(null)}
      />
    </MainContainer>
  );
};
