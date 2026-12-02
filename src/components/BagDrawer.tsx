import { useEffect } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import type { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

export interface BagLineItem {
  product: Product;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagLineItem[];
  totalCount: number;
  checkoutPreviewed: boolean;
  onClose: () => void;
  onIncrement: (productId: number) => void;
  onDecrement: (productId: number) => void;
  onRemove: (productId: number) => void;
  onClearBag: () => void;
  onPreviewCheckout: () => void;
  onExploreCollection: () => void;
}

export function BagDrawer({
  open,
  items,
  totalCount,
  checkoutPreviewed,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onClearBag,
  onPreviewCheckout,
  onExploreCollection,
}: BagDrawerProps) {
  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2A241E]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#2A241E]/15 bg-[#F6F1E9] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2A241E]/12 px-6 py-5">
          <div>
            <h2
              id="bag-drawer-title"
              className="font-serif text-2xl font-normal text-[#66675B]"
            >
              Your bag
            </h2>
            <p className="mt-0.5 text-xs text-[#6E6D62] tabular-nums">
              {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-10 w-10 items-center justify-center border border-[#2A241E]/15 text-[#66675B] transition-colors duration-150 hover:bg-[#EAE0D0] hover:text-[#3F4B37]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Itemized list */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-serif text-2xl text-[#66675B]">Your bag is empty.</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6E6D62]">
                Explore the imagined Tanzanian botanical collection and add concept pieces to
                preview your selection.
              </p>
              <button
                type="button"
                onClick={onExploreCollection}
                className="mt-6 bg-[#3F4B37] px-6 py-2.5 text-sm font-medium text-[#F6F1E9] transition-colors duration-150 hover:bg-[#2E3828]"
              >
                Explore the collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#2A241E]/12">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <div className="w-24 shrink-0 overflow-hidden border border-[#2A241E]/10 bg-[#EAE0D0]">
                    <ProductVisual product={product} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg leading-snug text-[#66675B]">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#6E6D62] transition-colors duration-150 hover:text-[#3F4B37]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#6E6D62] tabular-nums">
                        {product.size} · Price TBC
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex h-8 items-center border border-[#2A241E]/20 bg-[#FBF8F3]">
                        <button
                          type="button"
                          onClick={() => onDecrement(product.id)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="flex h-full w-8 items-center justify-center text-[#66675B] transition-colors duration-150 hover:bg-[#EAE0D0] hover:text-[#3F4B37]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums text-[#66675B]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrement(product.id)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="flex h-full w-8 items-center justify-center text-[#66675B] transition-colors duration-150 hover:bg-[#EAE0D0] hover:text-[#3F4B37]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="text-xs text-[#6E6D62] underline decoration-[#66675B]/35 underline-offset-4 transition-colors duration-150 hover:text-[#3F4B37]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary & preview checkout footer */}
        <div className="border-t border-[#2A241E]/12 bg-[#FBF8F3] px-6 py-5">
          {items.length > 0 && (
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-[#747368]">Subtotal and delivery</span>
              <span className="font-medium text-[#66675B]">To be confirmed</span>
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={items.length === 0}
              onClick={onPreviewCheckout}
              className="flex h-11 flex-1 items-center justify-center whitespace-nowrap bg-[#3F4B37] px-5 text-sm font-medium text-[#F6F1E9] transition-colors duration-150 hover:bg-[#2E3828] disabled:cursor-not-allowed disabled:bg-[#3F4B37]/40"
            >
              Preview checkout
            </button>
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearBag}
                className="h-11 whitespace-nowrap border border-[#2A241E]/20 px-4 text-sm text-[#66675B] transition-colors duration-150 hover:bg-[#EAE0D0] hover:text-[#3F4B37]"
              >
                Clear
              </button>
            )}
          </div>

          {checkoutPreviewed && (
            <p
              role="status"
              className="mt-4 border border-[#3F4B37]/25 bg-[#F6F1E9] px-4 py-3 text-xs leading-relaxed text-[#66675B]"
            >
              Checkout preview only. No payment or personal details are collected.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
