import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import UniversityCard from '@/react-app/components/UniversityCard';
import LanguageToggle from '@/react-app/components/LanguageToggle';
import { useUniversities } from '@/react-app/hooks/useApi';

export default function Universities() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { data: universitiesData, loading: universitiesLoading } = useUniversities();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const isRTL = language === 'ar';
  
  const filteredUniversities = universitiesData?.universities?.filter(uni => 
    (selectedRegion === 'all' || uni.region === selectedRegion) &&
    (searchTerm === '' || 
     uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     uni.country.toLowerCase().includes(searchTerm.toLowerCase()))
  ) || [];

  const regions = [
    { key: 'all', label: { en: 'All Regions', ar: 'جميع المناطق', fr: 'Toutes les régions', es: 'Todas las regiones', zh: '所有地区', hi: 'सभी क्षेत्र', de: 'Alle Regionen', ja: 'すべての地域', pt: 'Todas as regiões', ru: 'Все регионы' } },
    { key: 'arab', label: { en: 'Arab Region', ar: 'المنطقة العربية', fr: 'Région arabe', es: 'Región árabe', zh: '阿拉伯地区', hi: 'अरब क्षेत्र', de: 'Arabische Region', ja: 'アラブ地域', pt: 'Região árabe', ru: 'Арабский регион' } },
    { key: 'us', label: { en: 'United States', ar: 'الولايات المتحدة', fr: 'États-Unis', es: 'Estados Unidos', zh: '美国', hi: 'संयुक्त राज्य', de: 'Vereinigte Staaten', ja: 'アメリカ合衆国', pt: 'Estados Unidos', ru: 'Соединенные Штаты' } },
    { key: 'asian', label: { en: 'Asia', ar: 'آسيا', fr: 'Asie', es: 'Asia', zh: '亚洲', hi: 'एशिया', de: 'Asien', ja: 'アジア', pt: 'Ásia', ru: 'Азия' } },
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 ${isRTL ? 'rtl' : ''}`}>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">FS</span>
              </div>
              <h1 className="text-xl font-bold">Future Skills</h1>
            </div>
            <div className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
              <LanguageToggle />
              <button 
                onClick={() => navigate('/')}
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                {t('nav.back_home')}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Universities Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('universities.title')}</h1>
          <p className="text-lg text-gray-600 mb-6">{t('universities.subtitle')}</p>
          
          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className={`absolute top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 ${isRTL ? 'right-3' : 'left-3'}`} />
              <input
                type="text"
                placeholder={t('universities.search_placeholder')}
                className={`w-full py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'}`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {regions.map((region) => (
                <option key={region.key} value={region.key}>
                  {region.label[language as keyof typeof region.label] || region.label.en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {t('universities.showing_results')} ({filteredUniversities.length})
            </h2>
          </div>
          
          {universitiesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUniversities.map((university) => (
                <UniversityCard 
                  key={university.id} 
                  university={university}
                  onClick={() => navigate(`/university/${university.id}`)}
                />
              ))}
            </div>
          )}

          {filteredUniversities.length === 0 && !universitiesLoading && (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg mb-2">{t('universities.no_results')}</div>
              <p className="text-gray-400">{t('universities.try_different_search')}</p>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">{t('universities.cta_title')}</h3>
          <p className="text-lg mb-6 opacity-90">{t('universities.cta_description')}</p>
          <button 
            onClick={() => alert('University registration feature coming soon!')}
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            {t('universities.cta_button')}
          </button>
        </div>
      </div>
    </div>
  );
}
