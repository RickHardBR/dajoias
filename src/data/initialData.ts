import { Category, Product, StoreSettings } from '../types/catalog';

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: 'Darlene Joias',
  whatsappNumber: '5511999999999',
  adminPin: '1234',
  homeLimit: 6,
};

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-aneis',
    name: 'Anéis',
    subcategories: [
      { id: 'sub-ane-solitarios', name: 'Solitários' },
      { id: 'sub-ane-aparadores', name: 'Aparadores' },
      { id: 'sub-ane-falange', name: 'Falange' },
      { id: 'sub-ane-cravejados', name: 'Cravejados' },
      { id: 'sub-ane-formatura', name: 'Formatura' },
      { id: 'sub-ane-regulaveis', name: 'Reguláveis' },
      { id: 'sub-ane-pedras', name: 'Com Pedras Naturais' },
    ],
  },
  {
    id: 'cat-aliancas',
    name: 'Alianças',
    subcategories: [
      { id: 'sub-ali-casamento', name: 'Casamento' },
      { id: 'sub-ali-noivado', name: 'Noivado' },
      { id: 'sub-ali-namoro', name: 'Namoro & Compromisso' },
      { id: 'sub-ali-anatomicas', name: 'Anatômicas' },
      { id: 'sub-ali-cravejadas', name: 'Cravejadas' },
      { id: 'sub-ali-bodas', name: 'Bodas' },
    ],
  },
  {
    id: 'cat-brincos',
    name: 'Brincos',
    subcategories: [
      { id: 'sub-bri-argolas', name: 'Argolas' },
      { id: 'sub-bri-cravejados', name: 'Cravejados' },
      { id: 'sub-bri-minimalistas', name: 'Minimalistas' },
      { id: 'sub-bri-earcuff', name: 'Ear Cuff & Ear Hook' },
      { id: 'sub-bri-segundo-furo', name: 'Segundo & Terceiro Furo' },
      { id: 'sub-bri-pendurados', name: 'Pendurados & Festa' },
      { id: 'sub-bri-perolas', name: 'Pérolas' },
    ],
  },
  {
    id: 'cat-pulseiras',
    name: 'Pulseiras',
    subcategories: [
      { id: 'sub-pul-riviera', name: 'Riviera' },
      { id: 'sub-pul-elos', name: 'Elos & Correntaria' },
      { id: 'sub-pul-braceletes', name: 'Braceletes' },
      { id: 'sub-pul-berloques', name: 'Para Berloques' },
      { id: 'sub-pul-infinito', name: 'Delicadas & Minimalistas' },
      { id: 'sub-pul-perolas', name: 'Pérolas & Pedras' },
    ],
  },
  {
    id: 'cat-correntes',
    name: 'Correntes',
    subcategories: [
      { id: 'sub-cor-veneziana', name: 'Veneziana' },
      { id: 'sub-cor-cartier', name: 'Cartier' },
      { id: 'sub-cor-singapura', name: 'Singapura' },
      { id: 'sub-cor-grumet', name: 'Grumet & Elo Português' },
      { id: 'sub-cor-pingentes', name: 'Com Pingente' },
    ],
  },
  {
    id: 'cat-gargantilhas',
    name: 'Gargantilhas & Chokers',
    subcategories: [
      { id: 'sub-gar-choker-lisa', name: 'Choker Lisa & Aro' },
      { id: 'sub-gar-riviera', name: 'Choker Riviera' },
      { id: 'sub-gar-fita', name: 'Fita / Laminada' },
      { id: 'sub-gar-pontos-luz', name: 'Pontos de Luz' },
      { id: 'sub-gar-correntaria', name: 'Correntaria' },
    ],
  },
  {
    id: 'cat-colares',
    name: 'Colares',
    subcategories: [
      { id: 'sub-col-longos', name: 'Colares Longos' },
      { id: 'sub-col-gravatinha', name: 'Gravatinha' },
      { id: 'sub-col-escapulario', name: 'Escapulários' },
      { id: 'sub-col-tercos', name: 'Terços & Religiosos' },
      { id: 'sub-col-personalizados', name: 'Personalizados & Iniciais' },
    ],
  },
  {
    id: 'cat-pingentes',
    name: 'Pingentes',
    subcategories: [
      { id: 'sub-pin-ponto-luz', name: 'Ponto de Luz' },
      { id: 'sub-pin-letras', name: 'Letras & Iniciais' },
      { id: 'sub-pin-religiosos', name: 'Religiosos & Crucifixos' },
      { id: 'sub-pin-coracao', name: 'Corações & Românticos' },
      { id: 'sub-pin-profissoes', name: 'Profissões & Símbolos' },
      { id: 'sub-pin-filhos', name: 'Filhos & Família' },
    ],
  },
  {
    id: 'cat-conjuntos',
    name: 'Conjuntos',
    subcategories: [
      { id: 'sub-con-festa', name: 'Festa & Gala' },
      { id: 'sub-con-dia', name: 'Dia a Dia' },
      { id: 'sub-con-noivas', name: 'Noivas & Madrinhas' },
      { id: 'sub-con-pedras', name: 'Pedras Coloridas' },
    ],
  },
  {
    id: 'cat-tornozeleiras',
    name: 'Tornozeleiras',
    subcategories: [
      { id: 'sub-tor-delicadas', name: 'Delicadas' },
      { id: 'sub-tor-pingentes', name: 'Com Pingentes' },
      { id: 'sub-tor-pontos-luz', name: 'Pontos de Luz' },
      { id: 'sub-tor-correntaria', name: 'Correntaria & Elos' },
    ],
  },
  {
    id: 'cat-piercings',
    name: 'Piercings',
    subcategories: [
      { id: 'sub-pie-fake', name: 'Piercing Fake (Pressão)' },
      { id: 'sub-pie-helix', name: 'Hélix & Conch' },
      { id: 'sub-pie-tragus', name: 'Trágus' },
      { id: 'sub-pie-nariz', name: 'Nariz' },
      { id: 'sub-pie-umbigo', name: 'Umbigo' },
    ],
  },
  {
    id: 'cat-infantil',
    name: 'Infantil & Baby',
    subcategories: [
      { id: 'sub-inf-brincos', name: 'Brincos Baby & Tarraxa Segura' },
      { id: 'sub-inf-pulseiras', name: 'Pulseiras com Plaquinha' },
      { id: 'sub-inf-correntes', name: 'Correntes & Pingentes' },
    ],
  },
  {
    id: 'cat-masculino',
    name: 'Masculino',
    subcategories: [
      { id: 'sub-mas-correntes', name: 'Correntes Masculinas' },
      { id: 'sub-mas-pulseiras', name: 'Pulseiras & Escapulários' },
      { id: 'sub-mas-aneis', name: 'Anéis & Sinetes' },
    ],
  },
  {
    id: 'cat-acessorios',
    name: 'Acessórios & Cuidados',
    subcategories: [
      { id: 'sub-ace-porta-joias', name: 'Porta-Joias' },
      { id: 'sub-ace-limpeza', name: 'Flanelas & Limpa-Joias' },
      { id: 'sub-ace-extensores', name: 'Extensores & Tarraxas' },
    ],
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Pulseira Riviera Zircônias Cristal',
    description:
      'Pulseira riviera banhada a ouro 18k com cravação inglesa de zircônias lapidação brilhante e fecho joia de segurança.',
    categoryId: 'cat-pulseiras',
    subcategoryId: 'sub-pul-riviera',
    imageUrl:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
    price: 289.9,
    active: true,
    featured: true,
    createdAt: '2026-12-19T10:00:00.000Z',
  },
  {
    id: 'prod-2',
    name: 'Brinco Argola Cravejada Ouro 18k',
    description:
      'Argola média com design anatômico, dupla fileira de microzircônias e banho hipoalergênico de alta durabilidade.',
    categoryId: 'cat-brincos',
    subcategoryId: 'sub-bri-argolas',
    imageUrl:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    price: 169.0,
    active: true,
    featured: true,
    createdAt: '2026-12-19T10:05:00.000Z',
  },
  {
    id: 'prod-3',
    name: 'Corrente Veneziana com Ponto de Luz',
    description:
      'Corrente veneziana fina de 45cm acompanhada de pingente ponto de luz em zircônia de alto brilho.',
    categoryId: 'cat-correntes',
    subcategoryId: 'sub-cor-pingentes',
    imageUrl:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    price: null,
    active: true,
    featured: true,
    createdAt: '2026-12-19T10:10:00.000Z',
  },
  {
    id: 'prod-4',
    name: 'Conjunto Gota Esmeralda Imperial',
    description:
      'Colar e par de brincos em formato gota com pedra fusion verde esmeralda cercada por halo de microzircônias.',
    categoryId: 'cat-conjuntos',
    subcategoryId: 'sub-con-festa',
    imageUrl:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    price: null,
    active: true,
    featured: true,
    createdAt: '2026-12-19T10:15:00.000Z',
  },
  {
    id: 'prod-5',
    name: 'Anel Solitário Clássico Dourado',
    description:
      'Anel solitário elegante com aro polido e pedra central lapidada, ideal para uso individual ou composição.',
    categoryId: 'cat-aneis',
    subcategoryId: 'sub-ane-solitarios',
    imageUrl:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    price: 219.9,
    active: true,
    featured: true,
    createdAt: '2026-12-19T10:20:00.000Z',
  },
  {
    id: 'prod-6',
    name: 'Bracelete Liso Orgânico Dourado',
    description:
      'Bracelete estruturado de linhas contemporâneas com acabamento espelhado em ouro 18k.',
    categoryId: 'cat-pulseiras',
    subcategoryId: 'sub-pul-braceletes',
    imageUrl:
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
    price: 245.0,
    active: true,
    featured: true,
    createdAt: '2026-12-19T10:25:00.000Z',
  },
];
