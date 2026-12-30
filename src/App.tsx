/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CollectionSection } from './components/CollectionSection';
import { ContactSection } from './components/ContactSection';
import { GalleryLightbox, ProductDetailModal } from './components/DetailModal';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { type CollectionItem, GALLERY_PHOTOS } from './data/storeConfig';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<CollectionItem | null>(
    null
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#161513]">
      <Navbar />

      <main>
        <HeroSection />
        <CollectionSection onSelectItem={setSelectedProduct} />
        <GallerySection onOpenPhoto={setLightboxIndex} />
        <ReviewsSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingActions />

      <ProductDetailModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <GalleryLightbox
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
