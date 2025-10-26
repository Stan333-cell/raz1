import { useState } from 'react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');

  const images = [
    {
      url: 'https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'exterior',
      title: 'Exterior Detailing'
    },
    {
      url: 'https://images.pexels.com/photos/6873871/pexels-photo-6873871.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'interior',
      title: 'Interior Premium'
    },
    {
      url: 'https://images.pexels.com/photos/5835359/pexels-photo-5835359.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'exterior',
      title: 'Paint Protection'
    },
    {
      url: 'https://images.pexels.com/photos/6872164/pexels-photo-6872164.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'interior',
      title: 'Leather Treatment'
    },
    {
      url: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'exterior',
      title: 'Wheel Detailing'
    },
    {
      url: 'https://images.pexels.com/photos/6872589/pexels-photo-6872589.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'interior',
      title: 'Deep Clean'
    }
  ];

  const filters = [
    { id: 'all', name: 'Toate' },
    { id: 'exterior', name: 'Exterior' },
    { id: 'interior', name: 'Interior' }
  ];

  const filteredImages = activeFilter === 'all'
    ? images
    : images.filter(img => img.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Vezi <span className="text-[#C9A961]">Rezultatele</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Muncă de calitate care vorbește de la sine
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-2.5 rounded-sm font-semibold transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-[#C9A961] text-black'
                    : 'bg-zinc-950 text-gray-400 hover:text-white border border-[#C9A961]/20 hover:border-[#C9A961]'
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-bold">{image.title}</h3>
                  <p className="text-[#C9A961] text-sm uppercase tracking-wide mt-1">
                    {image.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
