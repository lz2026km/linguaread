import React from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface ImageResult {
  id: string;
  title: string;
  titleZh: string;
  thumbnail: string;
  source: string;
  category: string;
}

interface SearchImageGridProps {
  images: ImageResult[];
  onImageClick: (id: string) => void;
}

const SearchImageGrid: React.FC<SearchImageGridProps> = ({ images, onImageClick }) => {
  const { darkMode } = useApp();

  if (!images.length) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <ImageIcon className={`w-4 h-4 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`} />
        <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
          Images
        </h3>
        <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
          ({images.length})
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {images.slice(0, 6).map((image, index) => (
          <motion.button
            key={image.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onImageClick(image.id)}
            className={`group relative aspect-square rounded-xl overflow-hidden border ${
              darkMode
                ? 'bg-gray-800 border-gray-700 hover:border-gray-600'
                : 'bg-gray-100 border-gray-200 hover:border-gray-300'
            } transition-colors`}
          >
            <div className={`w-full h-full flex items-center justify-center ${
              darkMode ? 'bg-gray-700' : 'bg-gray-200'
            }`}>
              <ImageIcon className={`w-8 h-8 ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`} />
            </div>

            <div className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}>
              <div className="absolute bottom-0 left-0 right-0 p-2">
                <p className="text-white text-xs font-medium truncate">
                  {image.titleZh || image.title}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <ExternalLink className="w-3 h-3 text-white/85" />
                  <span className="text-white/85 text-xs truncate">{image.source}</span>
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {images.length > 6 && (
        <p className={`text-center text-xs ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
          +{images.length - 6} more images
        </p>
      )}
    </div>
  );
};

export default SearchImageGrid;

