import { useRef } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { Recipe } from '../data/recipes';
import { useApp } from '../context/AppContext';
import useEmblaCarousel from 'embla-carousel-react';

interface RecipeCarouselProps {
  title: string;
  recipes: Recipe[];
  emptyMessage?: string;
}

export function RecipeCarousel({ title, recipes, emptyMessage = 'No hay recetas disponibles' }: RecipeCarouselProps) {
  const navigate = useNavigate();
  const { isRecetaGuardada, toggleRecetaGuardada } = useApp();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start' });
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  if (recipes.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Header con título y botones de navegación */}
      <div className="flex items-center justify-between px-4">
        <h2 className="text-base" style={{ fontWeight: 700, color: '#1f2937' }}>
          {title}
        </h2>
        <div className="flex gap-1">
          <button
            ref={prevBtnRef}
            onClick={scrollPrev}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Anterior"
          >
            <ChevronLeft size={18} className="text-gray-600" />
          </button>
          <button
            ref={nextBtnRef}
            onClick={scrollNext}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Siguiente"
          >
            <ChevronRight size={18} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Carrusel */}
      <div className="overflow-hidden px-4">
        <div ref={emblaRef} className="flex gap-3">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="shrink-0 w-[160px] cursor-pointer"
              onClick={() => navigate(`/receta/${recipe.id}`)}
            >
              {/* Card */}
              <div className="relative rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                {/* Imagen */}
                <div className="relative w-full h-32 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-transparent" />

                  {/* Botón guardar */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleRecetaGuardada(recipe.id);
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
                  >
                    <Heart
                      size={14}
                      className={isRecetaGuardada(recipe.id) ? 'fill-rose-500 text-rose-500' : 'text-gray-600'}
                    />
                  </button>
                </div>

                {/* Info */}
                <div className="p-2 bg-white">
                  <p className="text-xs text-gray-600 truncate" style={{ fontWeight: 500 }}>
                    {recipe.time} min
                  </p>
                  <p className="text-xs text-gray-900 line-clamp-2 mt-0.5" style={{ fontWeight: 600 }}>
                    {recipe.name}
                  </p>
                  <div className="mt-1.5 flex gap-1">
                    <span
                      className={`inline-block px-1.5 py-0.5 rounded text-[10px] ${
                        recipe.indicatorColor === 'blue'
                          ? 'bg-blue-50 text-blue-600'
                          : recipe.indicatorColor === 'teal'
                          ? 'bg-teal-50 text-teal-600'
                          : recipe.indicatorColor === 'green'
                          ? 'bg-green-50 text-green-600'
                          : 'bg-orange-50 text-orange-600'
                      }`}
                      style={{ fontWeight: 600 }}
                    >
                      {recipe.nutritionalIndicator}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
