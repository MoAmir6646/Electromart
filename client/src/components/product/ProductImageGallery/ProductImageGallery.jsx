import { useState } from 'react';

const ProductImageGallery = ({ images = [] }) => {
  const [selected, setSelected] = useState(0);

  const gallery = images.length > 0 ? images : ['/images/placeholder-product.svg'];

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden">
        <img src={gallery[selected]} alt="Product" className="w-full h-full object-cover" />
      </div>
      {gallery.length > 1 && (
        <div className="flex gap-3">
          {gallery.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelected(idx)}
              className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                selected === idx ? 'border-primary-600' : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImageGallery;