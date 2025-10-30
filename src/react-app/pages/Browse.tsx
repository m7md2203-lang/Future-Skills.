import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, Grid, List } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import SkillCard from '@/react-app/components/SkillCard';
import LanguageToggle from '@/react-app/components/LanguageToggle';
import { useCategories, useSkills } from '@/react-app/hooks/useApi';

export default function Browse() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { data: categoriesData } = useCategories();
  const { data: skillsData, loading: skillsLoading } = useSkills();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const isRTL = language === 'ar';
  
  const filteredSkills = skillsData?.skills?.filter(skill => 
    (selectedCategory === 'all' || skill.category_id.toString() === selectedCategory) &&
    (searchTerm === '' || skill.name.toLowerCase().includes(searchTerm.toLowerCase()))
  ) || [];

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

      {/* Browse Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('browse.title')}</h1>
          
          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className={`absolute top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 ${isRTL ? 'right-3' : 'left-3'}`} />
              <input
                type="text"
                placeholder={t('browse.search_placeholder')}
                className={`w-full py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'}`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">{t('browse.all_categories')}</option>
                {categoriesData?.categories?.map((category) => (
                  <option key={category.id} value={category.id.toString()}>
                    {category.localized_name}
                  </option>
                ))}
              </select>
              
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 ${viewMode === 'list' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {t('browse.showing_results')} ({filteredSkills.length})
            </h2>
          </div>
          
          {skillsLoading ? (
            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
              {filteredSkills.map((skill) => (
                <SkillCard 
                  key={skill.id} 
                  skill={skill}
                  onClick={() => navigate(`/skill/${skill.id}`)}
                />
              ))}
            </div>
          )}

          {filteredSkills.length === 0 && !skillsLoading && (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg mb-2">{t('browse.no_results')}</div>
              <p className="text-gray-400">{t('browse.try_different_search')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
