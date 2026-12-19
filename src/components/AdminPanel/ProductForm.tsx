import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { ImagePlus, Save, X } from 'lucide-react';
import { Category, Product } from '../../types/catalog';
import { resizeImageToSquareDataUrl } from '../../utils/formatters';

interface ProductFormProps {
  categories: Category[];
  editingProduct: Product | null;
  onSave: (data: Omit<Product, 'id' | 'createdAt'>) => void;
  onCancelEdit: () => void;
}

const FormCard = styled.form`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FormHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const FormTitle = styled.h3`
  font-size: 1.15rem;
`;

const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.goldLight};
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.silverLight};
  font-size: 0.95rem;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.gold};
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.silverLight};
  font-size: 0.95rem;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.gold};
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 92px;
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.silverLight};
  font-size: 0.95rem;
  resize: vertical;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.gold};
  }
`;

const ImageUploadRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
  }
`;

const PreviewBox = styled.div`
  width: 120px;
  height: 120px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  background: ${({ theme }) => theme.colors.bgSecondary};
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.silverMuted};
  font-size: 0.75rem;
  text-align: center;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const UploadControls = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FileLabel = styled.label`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px dashed ${({ theme }) => theme.colors.gold};
  background: ${({ theme }) => theme.colors.goldMuted};
  color: ${({ theme }) => theme.colors.goldLight};
  font-size: 0.88rem;
  font-weight: 500;
  cursor: pointer;
`;

const HiddenFileInput = styled.input`
  display: none;
`;

const CheckboxRow = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: ${({ theme }) => theme.colors.silver};
  cursor: pointer;
`;

const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 4px;
`;

const PrimaryButton = styled.button`
  flex: 1;
  min-width: 180px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 18px;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.gold};
  color: ${({ theme }) => theme.colors.bgPrimary};
  font-weight: 600;
  font-size: 0.94rem;
`;

const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 13px 16px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.goldBorder};
  color: ${({ theme }) => theme.colors.silver};
  font-size: 0.9rem;
`;

const ErrorMsg = styled.p`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.84rem;
`;

export const ProductForm: React.FC<ProductFormProps> = ({
  categories,
  editingProduct,
  onSave,
  onCancelEdit,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [subcategoryId, setSubcategoryId] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isConsult, setIsConsult] = useState(false);
  const [priceText, setPriceText] = useState('');
  const [active, setActive] = useState(true);
  const [featured, setFeatured] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setDescription(editingProduct.description);
      setCategoryId(editingProduct.categoryId);
      setSubcategoryId(editingProduct.subcategoryId);
      setImageUrl(editingProduct.imageUrl);
      setIsConsult(editingProduct.price === null);
      setPriceText(editingProduct.price !== null ? String(editingProduct.price) : '');
      setActive(editingProduct.active);
      setFeatured(editingProduct.featured);
      setError('');
    } else {
      setName('');
      setDescription('');
      setCategoryId(categories[0]?.id ?? '');
      setSubcategoryId(categories[0]?.subcategories[0]?.id ?? '');
      setImageUrl('');
      setIsConsult(false);
      setPriceText('');
      setActive(true);
      setFeatured(true);
      setError('');
    }
  }, [editingProduct, categories]);

  const currentCategory = categories.find((c) => c.id === categoryId);

  const handleCategoryChange = (nextCategoryId: string) => {
    setCategoryId(nextCategoryId);
    const nextCat = categories.find((c) => c.id === nextCategoryId);
    setSubcategoryId(nextCat?.subcategories[0]?.id ?? '');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const squareDataUrl = await resizeImageToSquareDataUrl(file);
      setImageUrl(squareDataUrl);
      setError('');
    } catch {
      setError('Não foi possível processar a imagem selecionada.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Informe o nome da joia.');
      return;
    }
    if (!categoryId) {
      setError('Selecione uma categoria.');
      return;
    }
    if (!imageUrl.trim()) {
      setError('Envie uma foto ou informe o link da imagem.');
      return;
    }

    let parsedPrice: number | null = null;
    if (!isConsult) {
      const normalized = Number(priceText.replace(',', '.'));
      if (!priceText.trim() || Number.isNaN(normalized) || normalized < 0) {
        setError('Informe um preço válido ou marque a opção "Consulte".');
        return;
      }
      parsedPrice = normalized;
    }

    onSave({
      name: name.trim(),
      description: description.trim() || 'Peça exclusiva Darlene Joias.',
      categoryId,
      subcategoryId,
      imageUrl: imageUrl.trim(),
      price: parsedPrice,
      active,
      featured,
    });

    if (!editingProduct) {
      setName('');
      setDescription('');
      setImageUrl('');
      setPriceText('');
      setIsConsult(false);
      setActive(true);
      setFeatured(true);
    }
    setError('');
  };

  return (
    <FormCard onSubmit={handleSubmit}>
      <FormHeader>
        <FormTitle>{editingProduct ? 'Editar Joia' : 'Cadastrar Nova Joia'}</FormTitle>
        {editingProduct && (
          <SecondaryButton type="button" onClick={onCancelEdit}>
            <X size={15} />
            <span>Cancelar</span>
          </SecondaryButton>
        )}
      </FormHeader>

      <Field>
        <Label htmlFor="prod-name">Nome da joia</Label>
        <Input
          id="prod-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Pulseira Riviera Zircônias"
        />
      </Field>

      <FieldGrid>
        <Field>
          <Label htmlFor="prod-category">Categoria</Label>
          <Select
            id="prod-category"
            value={categoryId}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </Select>
        </Field>

        <Field>
          <Label htmlFor="prod-subcategory">Subcategoria</Label>
          <Select
            id="prod-subcategory"
            value={subcategoryId}
            onChange={(e) => setSubcategoryId(e.target.value)}
          >
            <option value="">Sem subcategoria</option>
            {currentCategory?.subcategories.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </Select>
        </Field>
      </FieldGrid>

      <Field>
        <Label>Foto da joia (padronizada automaticamente em 1:1)</Label>
        <ImageUploadRow>
          <PreviewBox>
            {imageUrl ? (
              <PreviewImage src={imageUrl} alt="Pré-visualização da joia" />
            ) : (
              <span>Prévia 1:1</span>
            )}
          </PreviewBox>
          <UploadControls>
            <FileLabel>
              <ImagePlus size={17} />
              <span>Escolher foto da galeria / câmera</span>
              <HiddenFileInput
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
              />
            </FileLabel>
            <Input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Ou cole a URL da imagem..."
              aria-label="URL da imagem"
            />
          </UploadControls>
        </ImageUploadRow>
      </Field>

      <Field>
        <Label htmlFor="prod-description">Descrição</Label>
        <Textarea
          id="prod-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Detalhes do banho, pedras, tamanho e acabamento..."
        />
      </Field>

      <FieldGrid>
        <Field>
          <Label htmlFor="prod-price">Preço (R$)</Label>
          <Input
            id="prod-price"
            type="text"
            inputMode="decimal"
            disabled={isConsult}
            value={isConsult ? '' : priceText}
            onChange={(e) => setPriceText(e.target.value)}
            placeholder={isConsult ? 'Exibirá "Consulte"' : 'Ex: 199.90'}
          />
        </Field>

        <Field style={{ justifyContent: 'flex-end', gap: '10px' }}>
          <CheckboxRow>
            <input
              type="checkbox"
              checked={isConsult}
              onChange={(e) => setIsConsult(e.target.checked)}
            />
            <span>Ocultar preço e exibir &quot;Consulte&quot;</span>
          </CheckboxRow>

          <CheckboxRow>
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
            />
            <span>Peça visível no catálogo</span>
          </CheckboxRow>

          <CheckboxRow>
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            <span>Exibir na tela principal</span>
          </CheckboxRow>
        </Field>
      </FieldGrid>

      {error && <ErrorMsg role="alert">{error}</ErrorMsg>}

      <ActionsRow>
        <PrimaryButton type="submit">
          <Save size={17} />
          <span>{editingProduct ? 'Salvar Alterações' : 'Adicionar ao Catálogo'}</span>
        </PrimaryButton>
      </ActionsRow>
    </FormCard>
  );
};
