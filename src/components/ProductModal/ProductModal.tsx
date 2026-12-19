import React from 'react';
import styled from 'styled-components';
import { MessageCircle, X } from 'lucide-react';
import { Product } from '../../types/catalog';
import { buildWhatsAppUrl, formatPrice } from '../../utils/formatters';

interface ProductModalProps {
  product: Product | null;
  categoryName: string;
  subcategoryName?: string;
  whatsappNumber: string;
  onClose: () => void;
}

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: ${({ theme }) => theme.colors.overlay};
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const ModalCard = styled.div`
  position: relative;
  width: 100%;
  max-width: 780px;
  max-height: 92vh;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.gold};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.goldGlow};
  display: grid;
  grid-template-columns: 1fr;

  @media (min-width: 720px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(8, 8, 10, 0.85);
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  color: ${({ theme }) => theme.colors.gold};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${({ theme }) => theme.colors.gold};
    color: ${({ theme }) => theme.colors.bgPrimary};
  }
`;

const ImageBox = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  background: ${({ theme }) => theme.colors.bgSecondary};
`;

const StyledImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Watermark = styled.img`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 46%;
  height: 46%;
  object-fit: contain;
  transform: translate(-50%, -50%);
  opacity: 0.28;
  mix-blend-mode: lighten;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.45));
  pointer-events: none;
  user-select: none;
`;

const Details = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Breadcrumb = styled.span`
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.silverMuted};
`;

const ProductTitle = styled.h2`
  font-size: 1.4rem;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.gold};
`;

const ProductPrice = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.35rem;
  color: ${({ theme }) => theme.colors.silverLight};
`;

const ProductDescription = styled.p`
  font-size: 0.92rem;
  color: ${({ theme }) => theme.colors.silver};
  line-height: 1.65;
  flex: 1;
`;

const WhatsAppButton = styled.a`
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 20px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.success};
  color: #081c0f;
  font-weight: 600;
  font-size: 0.95rem;
  transition: background 0.2s ease, transform 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.successDark};
    color: #ffffff;
    transform: translateY(-1px);
  }
`;

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  categoryName,
  subcategoryName,
  whatsappNumber,
  onClose,
}) => {
  if (!product) return null;

  const whatsappUrl = buildWhatsAppUrl(whatsappNumber, product.name, categoryName);

  return (
    <Backdrop onClick={onClose} role="dialog" aria-modal="true" aria-label={product.name}>
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <CloseButton type="button" onClick={onClose} aria-label="Fechar detalhes">
          <X size={18} />
        </CloseButton>

        <ImageBox>
          <StyledImage src={product.imageUrl} alt={product.name} />
          <Watermark src="/favicon.png" alt="" aria-hidden="true" />
        </ImageBox>

        <Details>
          <Breadcrumb>
            {categoryName}
            {subcategoryName ? ` • ${subcategoryName}` : ''}
          </Breadcrumb>
          <ProductTitle>{product.name}</ProductTitle>
          <ProductPrice>{formatPrice(product.price)}</ProductPrice>
          <ProductDescription>{product.description}</ProductDescription>

          <WhatsAppButton
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={19} />
            <span>Consultar no WhatsApp</span>
          </WhatsAppButton>
        </Details>
      </ModalCard>
    </Backdrop>
  );
};
