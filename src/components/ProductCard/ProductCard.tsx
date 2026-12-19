import React from 'react';
import styled from 'styled-components';
import { MessageCircle } from 'lucide-react';
import { Product } from '../../types/catalog';
import { formatPrice } from '../../utils/formatters';

interface ProductCardProps {
  product: Product;
  categoryName: string;
  subcategoryName?: string;
  onSelect: (product: Product) => void;
}

const Card = styled.article`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: ${({ theme }) => theme.shadows.card};
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.colors.gold};
    box-shadow: ${({ theme }) => theme.shadows.goldGlow};
  }
`;

const ImageFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  background: ${({ theme }) => theme.colors.bgSecondary};
  overflow: hidden;
  flex-shrink: 0;
`;

const ProductImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.35s ease;

  ${Card}:hover & {
    transform: scale(1.04);
  }
`;

const Watermark = styled.img`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 48%;
  height: 48%;
  object-fit: contain;
  transform: translate(-50%, -50%);
  opacity: 0.28;
  mix-blend-mode: lighten;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.45));
  pointer-events: none;
  user-select: none;
`;

const CategoryTag = styled.span`
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(8, 8, 10, 0.78);
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  color: ${({ theme }) => theme.colors.goldLight};
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.04em;
`;

const CardBody = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
`;

const SubLabel = styled.span`
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.silverMuted};
`;

const Title = styled.h3`
  font-size: 1rem;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.gold};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Description = styled.p`
  font-size: 0.84rem;
  color: ${({ theme }) => theme.colors.silver};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
`;

const FooterRow = styled.div`
  margin-top: 8px;
  padding-top: 12px;
  border-top: 1px solid rgba(212, 175, 55, 0.16);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const PriceText = styled.span<{ $isConsult: boolean }>`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ $isConsult }) => ($isConsult ? '0.95rem' : '1.08rem')};
  font-weight: 600;
  color: ${({ theme, $isConsult }) =>
    $isConsult ? theme.colors.goldLight : theme.colors.silverLight};
  letter-spacing: 0.04em;
`;

const DetailHint = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gold};
  font-weight: 500;
`;

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  categoryName,
  subcategoryName,
  onSelect,
}) => {
  const isConsult = product.price === null;

  return (
    <Card
      onClick={() => onSelect(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(product);
        }
      }}
    >
      <ImageFrame>
        <ProductImage src={product.imageUrl} alt={product.name} loading="lazy" />
        <Watermark src="/favicon.png" alt="" aria-hidden="true" />
        <CategoryTag>{categoryName}</CategoryTag>
      </ImageFrame>

      <CardBody>
        {subcategoryName && <SubLabel>{subcategoryName}</SubLabel>}
        <Title>{product.name}</Title>
        <Description>{product.description}</Description>

        <FooterRow>
          <PriceText $isConsult={isConsult}>{formatPrice(product.price)}</PriceText>
          <DetailHint>
            <MessageCircle size={14} />
            <span>Ver peça</span>
          </DetailHint>
        </FooterRow>
      </CardBody>
    </Card>
  );
};
