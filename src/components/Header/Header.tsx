import React from 'react';
import styled from 'styled-components';
import { ShieldCheck, Store } from 'lucide-react';

interface HeaderProps {
  storeName: string;
  isAdminView: boolean;
  onToggleView: () => void;
}

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(8, 8, 10, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.goldBorder};
`;

const HeaderInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const LogoWrapper = styled.div`
  width: 56px;
  height: 56px;
  border-radius: ${({ theme }) => theme.radii.sm};
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (min-width: 640px) {
    width: 66px;
    height: 66px;
  }
`;

const LogoImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.22);
  mix-blend-mode: lighten;
`;

const BrandText = styled.div`
  display: flex;
  flex-direction: column;
`;

const BrandTitle = styled.h1`
  font-size: 1.2rem;
  line-height: 1.1;
  color: ${({ theme }) => theme.colors.gold};

  @media (min-width: 640px) {
    font-size: 1.45rem;
  }
`;

const BrandSubtitle = styled.span`
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.silverMuted};
`;

const ModeButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-radius: ${({ theme }) => theme.radii.full};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgCard};
  color: ${({ theme }) => theme.colors.goldLight};
  font-size: 0.82rem;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.gold};
    background: ${({ theme }) => theme.colors.goldMuted};
  }
`;

export const Header: React.FC<HeaderProps> = ({
  storeName,
  isAdminView,
  onToggleView,
}) => {
  return (
    <HeaderWrapper>
      <HeaderInner>
        <Brand>
          <LogoWrapper>
            <LogoImage src="/logo.jpg" alt={`Logo ${storeName}`} />
          </LogoWrapper>
          <BrandText>
            <BrandTitle>{storeName}</BrandTitle>
            <BrandSubtitle>Catálogo Exclusivo</BrandSubtitle>
          </BrandText>
        </Brand>

        <ModeButton type="button" onClick={onToggleView}>
          {isAdminView ? (
            <>
              <Store size={16} />
              <span>Ver Catálogo</span>
            </>
          ) : (
            <>
              <ShieldCheck size={16} />
              <span>Admin</span>
            </>
          )}
        </ModeButton>
      </HeaderInner>
    </HeaderWrapper>
  );
};
