import * as Icons from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import type { SkillCategoryWithTranslation } from '@/shared/types';

interface CategoryCardProps {
  category: SkillCategoryWithTranslation;
  skillCount?: number;
  onClick?: () => void;
}

export default function CategoryCard({ category, skillCount, onClick }: CategoryCardProps) {
  const { t } = useLanguage();
  
  const IconComponent = category.icon && Icons[category.icon as keyof typeof Icons] 
    ? Icons[category.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>
    : Icons.BookOpen;

  return (
    <div 
      className="relative overflow-hidden bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div 
        className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity"
        style={{ backgroundColor: category.color || '#6B7280' }}
      />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${category.color}20` || '#6B728020' }}
          >
            <IconComponent 
              className="w-6 h-6"
              style={{ color: category.color || '#6B7280' }}
            />
          </div>
          {skillCount !== undefined && (
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              {skillCount} {t('card.skills_count')}
            </span>
          )}
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {category.localized_name}
        </h3>
        
        {category.localized_description && (
          <p className="text-gray-600 text-sm line-clamp-2 mb-4">
            {category.localized_description}
          </p>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex -space-x-1">
              {[1, 2, 3].map((i) => (
                <div 
                  key={i}
                  className="w-6 h-6 rounded-full border-2 border-white bg-gradient-to-r from-gray-300 to-gray-400"
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">1.2k+ {t('card.learners_count')}</span>
          </div>
          <div 
            className="text-sm font-medium group-hover:underline"
            style={{ color: category.color || '#6B7280' }}
          >
            {t('card.explore')}
          </div>
        </div>
      </div>
    </div>
  );
}
