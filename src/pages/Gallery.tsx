import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Users, BookOpen, Palette } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Placeholder gallery data - in real app, these would be actual photos
  const galleryData = [
    {
      id: 1,
      category: 'classroom',
      title: 'Ruang Kelas TK B',
      description: 'Suasana pembelajaran yang nyaman dan kondusif'
    },
    {
      id: 2,
      category: 'activities',
      title: 'Kegiatan Melukis',
      description: 'Anak-anak sedang berkreasi dengan cat air'
    },
    {
      id: 3,
      category: 'playground',
      title: 'Area Bermain Outdoor',
      description: 'Playground yang aman dan menyenangkan'
    },
    {
      id: 4,
      category: 'activities',
      title: 'Pembelajaran Sains',
      description: 'Eksperimen sederhana yang menarik'
    },
    {
      id: 5,
      category: 'classroom',
      title: 'Perpustakaan Mini',
      description: 'Sudut baca yang nyaman untuk anak-anak'
    },
    {
      id: 6,
      category: 'events',
      title: 'Perayaan Hari Kemerdekaan',
      description: 'Lomba 17-an yang meriah'
    },
    {
      id: 7,
      category: 'activities',
      title: 'Cooking Class',
      description: 'Belajar membuat makanan sehat'
    },
    {
      id: 8,
      category: 'playground',
      title: 'Kolam Renang',
      description: 'Fasilitas renang yang aman untuk anak'
    },
    {
      id: 9,
      category: 'events',
      title: 'Pentas Seni',
      description: 'Pertunjukan tari tradisional'
    }
  ];

  const categories = [
    { id: 'all', name: 'Semua', icon: Users },
    { id: 'classroom', name: 'Ruang Kelas', icon: BookOpen },
    { id: 'activities', name: 'Kegiatan', icon: Palette },
    { id: 'playground', name: 'Playground', icon: Play },
    { id: 'events', name: 'Acara', icon: Users },
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryData 
    : galleryData.filter(item => item.category === selectedCategory);

  const generatePlaceholderImage = (id: number, title: string) => {
    // Generate placeholder with consistent colors based on ID
    const colors = [
      'from-primary to-accent',
      'from-secondary to-primary',
      'from-accent to-secondary',
      'from-primary-light to-accent-light',
      'from-secondary-light to-primary'
    ];
    const colorClass = colors[id % colors.length];
    
    return (
      <div className={`w-full h-full bg-gradient-to-br ${colorClass} flex items-center justify-center text-white text-center p-4`}>
        <div>
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="w-8 h-8" />
          </div>
          <h3 className="font-semibold text-lg">{title}</h3>
        </div>
      </div>
    );
  };

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="glass rounded-3xl p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Galeri BIMBA SAWANGAN
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Lihat momen-momen indah kegiatan pembelajaran dan bermain anak-anak di BIMBA SAWANGAN.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'btn-glass btn-primary'
                    : 'glass hover:scale-105'
                }`}
              >
                <category.icon className="w-5 h-5" />
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((item, index) => (
              <div
                key={item.id}
                className="glass rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer group"
                onClick={() => openLightbox(index)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  {generatePlaceholderImage(item.id, item.title)}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                        <Play className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg text-primary mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Navigation buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <div className="glass rounded-2xl overflow-hidden">
              <div className="aspect-[4/3]">
                {generatePlaceholderImage(
                  filteredImages[selectedImage].id,
                  filteredImages[selectedImage].title
                )}
              </div>
              <div className="p-6 bg-white">
                <h3 className="font-semibold text-xl text-primary mb-2">
                  {filteredImages[selectedImage].title}
                </h3>
                <p className="text-muted-foreground">
                  {filteredImages[selectedImage].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '200+', label: 'Siswa Aktif' },
              { number: '15+', label: 'Guru Berpengalaman' },
              { number: '8+', label: 'Program Unggulan' },
              { number: '14', label: 'Tahun Berpengalaman' }
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;