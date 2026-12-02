import { useEffect, useState } from 'react';
import { ChevronDown, Minus, Plus, X } from 'lucide-react';
import type { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (productId: number, quantity: number) => void;
}

const ACCORDION_ITEMS = [
  {
    id: 'inci',
    title: 'Full ingredients (INCI)',
    body: 'Pending formulation.',
  },
  {
    id: 'allergies',
    title: 'Allergies and sensitivities',
    body: 'Not assessed. Do not use this concept as safety advice.',
  },
  {
    id: 'usage',
    title: 'How to use',
    body: 'Instructions pending safety assessment.',
  },
] as const;

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>('inci');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setOpenSection('inci');
    setJustAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product.id, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A241E]/50 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#2A241E]/15 bg-[#F6F1E9] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center border border-[#2A241E]/15 bg-[#F6F1E9]/90 text-[#66675B] transition-colors duration-150 hover:bg-[#EAE0D0] hover:text-[#3F4B37]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left gallery column */}
          <div className="flex flex-col justify-between bg-[#EAE0D0]/60 p-6 md:col-span-6 md:p-8">
            <div className="overflow-hidden border border-[#2A241E]/10 bg-[#EAE0D0]">
              <ProductVisual product={product} eager />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#605F54]">
              Concept packaging visual. Formulation, pricing, and regulatory labelling are pending
              verification for educational demonstration.
            </p>
          </div>

          {/* Right contiguous purchase module */}
          <div className="flex flex-col p-6 md:col-span-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2 pr-10 text-xs text-[#6E6D62]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.size}</span>
              <span aria-hidden="true">·</span>
              <span>Price TBC</span>
            </div>

            <h2
              id="product-detail-title"
              className="mt-2 font-serif text-3xl font-normal leading-tight text-[#66675B] sm:text-4xl"
            >
              {product.name}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#6E6D62]">{product.ritualNote}</p>

            <div className="mt-5 border-y border-[#2A241E]/12 py-3.5 text-sm">
              <span className="text-[#6E6D62]">Ingredient inspiration: </span>
              <span className="font-medium text-[#66675B]">{product.ingredient}</span>
            </div>

            {/* Contiguous quantity & Add to Bag control */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div
                className="inline-flex h-11 items-center border border-[#2A241E]/25 bg-[#FBF8F3]"
                aria-label="Quantity"
              >
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-[#66675B] transition-colors duration-150 hover:bg-[#EAE0D0] hover:text-[#3F4B37]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums text-[#66675B]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-[#66675B] transition-colors duration-150 hover:bg-[#EAE0D0] hover:text-[#3F4B37]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex h-11 flex-1 items-center justify-center whitespace-nowrap bg-[#3F4B37] px-6 text-sm font-medium text-[#F6F1E9] transition-colors duration-150 hover:bg-[#2E3828]"
              >
                {justAdded ? 'Added to bag' : 'Add to bag'}
              </button>
            </div>

            {/* Expandable concept & safety disclosures */}
            <div className="mt-7 border-t border-[#2A241E]/12">
              {ACCORDION_ITEMS.map((item) => {
                const isOpen = openSection === item.id;
                return (
                  <div key={item.id} className="border-b border-[#2A241E]/12">
                    <button
                      type="button"
                      onClick={() => setOpenSection(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-3.5 text-left text-sm font-medium text-[#66675B] transition-colors duration-150 hover:text-[#3F4B37]"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#66675B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm leading-relaxed text-[#6E6D62]">{item.body}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
