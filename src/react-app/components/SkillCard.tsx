import { Clock, Star, Users } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import type { SkillWithTranslation } from '@/shared/types';

interface SkillCardProps {
  skill: SkillWithTranslation;
  onClick?: () => void;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-red-100 text-red-800',
};

export default function SkillCard({ skill, onClick }: SkillCardProps) {
  const { t } = useLanguage();
  
  const difficultyLabels = {
    beginner: t('difficulty.beginner'),
    intermediate: t('difficulty.intermediate'),
    advanced: t('difficulty.advanced'),
  };
  const formatTime = (minutes: number | null) => {
    if (!minutes) return '';
    if (minutes < 60) return `${minutes} ${t('common.minutes').slice(0, 3)}`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}${t('common.hours').slice(0, 1)} ${remainingMinutes}${t('common.minutes').slice(0, 1)}` : `${hours}${t('common.hours').slice(0, 1)}`;
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
            {skill.localized_name}
          </h3>
          {skill.category_name && (
            <div className="flex items-center mt-1">
              <span 
                className="inline-block w-2 h-2 rounded-full mr-2"
                style={{ backgroundColor: skill.category_color || '#6B7280' }}
              />
              <span className="text-sm text-gray-500">{skill.category_name}</span>
            </div>
          )}
        </div>
        {skill.difficulty_level && (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[skill.difficulty_level]}`}>
            {difficultyLabels[skill.difficulty_level]}
          </span>
        )}
      </div>
      
      {skill.localized_description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {skill.localized_description}
        </p>
      )}
      
      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center space-x-4">
          {skill.estimated_time_minutes && (
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              <span>{formatTime(skill.estimated_time_minutes)}</span>
            </div>
          )}
          <div className="flex items-center">
            <Star className="w-4 h-4 mr-1" />
            <span>4.8</span>
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            <span>1.2k</span>
          </div>
        </div>
        <div className="text-indigo-600 font-medium group-hover:text-indigo-700">
          {t('card.start_learning')}
        </div>
      </div>
    </div>
  );
}
