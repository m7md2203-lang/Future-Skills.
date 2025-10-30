import { Users, ExternalLink, MapPin } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import type { UniversityWithMemberCount } from '@/shared/types';

interface UniversityCardProps {
  university: UniversityWithMemberCount;
  onClick?: () => void;
}

const regionColors = {
  arab: 'bg-emerald-100 text-emerald-800',
  us: 'bg-blue-100 text-blue-800',
  asian: 'bg-purple-100 text-purple-800',
  european: 'bg-orange-100 text-orange-800',
  other: 'bg-gray-100 text-gray-800',
};

const regionLabels: Record<string, Record<string, string>> = {
  en: {
    arab: 'Arab Region',
    us: 'United States',
    asian: 'Asia',
    european: 'Europe',
    other: 'Other',
  },
  ar: {
    arab: 'المنطقة العربية',
    us: 'الولايات المتحدة',
    asian: 'آسيا',
    european: 'أوروبا',
    other: 'أخرى',
  },
  fr: {
    arab: 'Région arabe',
    us: 'États-Unis',
    asian: 'Asie',
    european: 'Europe',
    other: 'Autre',
  },
  es: {
    arab: 'Región árabe',
    us: 'Estados Unidos',
    asian: 'Asia',
    european: 'Europa',
    other: 'Otro',
  },
  zh: {
    arab: '阿拉伯地区',
    us: '美国',
    asian: '亚洲',
    european: '欧洲',
    other: '其他',
  },
  hi: {
    arab: 'अरब क्षेत्र',
    us: 'संयुक्त राज्य',
    asian: 'एशिया',
    european: 'यूरोप',
    other: 'अन्य',
  },
  de: {
    arab: 'Arabische Region',
    us: 'Vereinigte Staaten',
    asian: 'Asien',
    european: 'Europa',
    other: 'Andere',
  },
  ja: {
    arab: 'アラブ地域',
    us: 'アメリカ合衆国',
    asian: 'アジア',
    european: 'ヨーロッパ',
    other: 'その他',
  },
  pt: {
    arab: 'Região árabe',
    us: 'Estados Unidos',
    asian: 'Ásia',
    european: 'Europa',
    other: 'Outro',
  },
  ru: {
    arab: 'Арабский регион',
    us: 'Соединенные Штаты',
    asian: 'Азия',
    european: 'Европа',
    other: 'Другой',
  },
};

export default function UniversityCard({ university, onClick }: UniversityCardProps) {
  const { language, t } = useLanguage();
  
  const displayName = language === 'ar' && university.name_ar 
    ? university.name_ar 
    : university.name;
    
  const displayDescription = language === 'ar' && university.description_ar 
    ? university.description_ar 
    : university.description;

  return (
    <div 
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            {university.logo_url ? (
              <img 
                src={university.logo_url} 
                alt={displayName}
                className="w-12 h-12 rounded-lg object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  {displayName.charAt(0)}
                </span>
              </div>
            )}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                {displayName}
              </h3>
              <div className="flex items-center space-x-2 mt-1">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">{university.country}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${regionColors[university.region]}`}>
                  {regionLabels[language]?.[university.region] || regionLabels.en[university.region]}
                </span>
              </div>
            </div>
          </div>
        </div>
        {university.website_url && (
          <a
            href={university.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-gray-100 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
      
      {displayDescription && (
        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
          {displayDescription}
        </p>
      )}
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1 text-gray-400" />
            <span className="text-sm text-gray-500">
              {university.member_count.toLocaleString()} {t('card.learners_count')}
            </span>
          </div>
          <div className="text-xs text-gray-400">
            @{university.domain}
          </div>
        </div>
        <div className="text-indigo-600 font-medium group-hover:text-indigo-700">
          {t('card.join_university')}
        </div>
      </div>
    </div>
  );
}
