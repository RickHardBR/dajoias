import React, { useState } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { AdminPanel } from './components/AdminPanel/AdminPanel';
import { CatalogView } from './components/CatalogView/CatalogView';
import { Header } from './components/Header/Header';
import { CatalogProvider, useCatalog } from './context/CatalogContext';
import { GlobalStyles } from './styles/GlobalStyles';
import { theme } from './styles/theme';

const AppShell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const ContentArea = styled.div`
  flex: 1;
`;

const Footer = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.goldBorder};
  padding: 20px;
  text-align: center;
  color: ${({ theme }) => theme.colors.silverMuted};
  font-size: 0.8rem;
`;

const AppContent: React.FC = () => {
  const { settings } = useCatalog();
  const [isAdminView, setIsAdminView] = useState(false);

  return (
    <AppShell>
      <Header
        storeName={settings.storeName}
        isAdminView={isAdminView}
        onToggleView={() => setIsAdminView((prev) => !prev)}
      />
      <ContentArea>{isAdminView ? <AdminPanel /> : <CatalogView />}</ContentArea>
      <Footer>
        © {new Date().getFullYear()} {settings.storeName} • Todos os direitos reservados
      </Footer>
    </AppShell>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <CatalogProvider>
        <AppContent />
      </CatalogProvider>
    </ThemeProvider>
  );
};

export default App;
