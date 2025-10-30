import { Crown, Clock, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';

interface SubscriptionStatusProps {
  planName: string;
  coursesUsed: number;
  maxCourses: number | null;
  isArabic?: boolean;
}

export default function SubscriptionStatus({ 
  planName, 
  coursesUsed, 
  maxCourses,
  isArabic = false 
}: SubscriptionStatusProps) {
  const { t } = useLanguage();
  
  const isPremium = maxCourses === null;
  const coursesLeft = maxCourses ? maxCourses - coursesUsed : null;
  const isNearLimit = coursesLeft !== null && coursesLeft <= 1;

  return (
    <div className={`bg-white rounded-xl border p-4 ${isNearLimit ? 'border-orange-200 bg-orange-50' : isPremium ? 'border-purple-200 bg-purple-50' : 'border-gray-200'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {isPremium ? (
            <Crown className="w-5 h-5 text-purple-600" />
          ) : (
            <Clock className="w-5 h-5 text-gray-500" />
          )}
          <div>
            <h4 className={`font-semibold ${isPremium ? 'text-purple-900' : 'text-gray-900'}`}>
              {isArabic ? (planName === 'Free' ? t('subscription.free') : t('subscription.premium')) : planName}
            </h4>
            <p className="text-sm text-gray-600">
              {isPremium ? (
                t('subscription.unlimited')
              ) : (
                `${coursesLeft} ${t('subscription.courses_left')}`
              )}
            </p>
          </div>
        </div>
        
        {!isPremium && isNearLimit && (
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
            {t('subscription.upgrade')}
          </button>
        )}
        
        {isPremium && (
          <CheckCircle className="w-5 h-5 text-green-500" />
        )}
      </div>
      
      {!isPremium && (
        <div className="mt-3">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all ${isNearLimit ? 'bg-orange-500' : 'bg-indigo-500'}`}
              style={{ width: `${maxCourses ? (coursesUsed / maxCourses) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
