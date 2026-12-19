export const formatPrice = (price: number | null): string => {
  if (price === null || Number.isNaN(price)) {
    return 'Consulte';
  }

  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price);
};

export const buildWhatsAppUrl = (
  whatsappNumber: string,
  productName: string,
  categoryName?: string
): string => {
  const digits = whatsappNumber.replace(/\D/g, '');
  const categoryInfo = categoryName ? ` (${categoryName})` : '';
  const message = `Olá, Darlene Joias! Tenho interesse na peça "${productName}"${categoryInfo}. Poderia me passar mais informações?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
};

export const resizeImageToSquareDataUrl = (
  file: File,
  size = 640,
  quality = 0.82
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Arquivo de imagem inválido.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }

        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;

        ctx.fillStyle = '#08080A';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
};
