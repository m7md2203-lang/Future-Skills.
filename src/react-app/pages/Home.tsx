import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Search, Zap, Target, Award, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import CategoryCard from '@/react-app/components/CategoryCard';
import SkillCard from '@/react-app/components/SkillCard';
import UniversityCard from '@/react-app/components/UniversityCard';
import LanguageToggle from '@/react-app/components/LanguageToggle';
import SubscriptionStatus from '@/react-app/components/SubscriptionStatus';
import { useCategories, useSkills, useUniversities, useSearch } from '@/react-app/hooks/useApi';

export default function Home() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { data: categoriesData, loading: categoriesLoading } = useCategories();
  const { data: skillsData, loading: skillsLoading } = useSkills();
  const { data: universitiesData, loading: universitiesLoading } = useUniversities();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const { data: searchResults, loading: searchLoading } = useSearch(searchTerm);

  // Load Google Fonts
  useEffect(() => {
    const link = document.createElement('link');
    const fontFamily = language === 'ar' ? 
      'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&display=swap' :
      'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap';
    link.href = fontFamily;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    // Apply font to body
    document.body.style.fontFamily = language === 'ar' ? 'Cairo, sans-serif' : 'Inter, sans-serif';
  }, [language]);

  const filteredSkills = searchTerm ? (searchResults?.skills || []) : (skillsData?.skills?.slice(0, 6) || []);
  const filteredUniversities = universitiesData?.universities?.filter(uni => 
    selectedRegion === 'all' || uni.region === selectedRegion
  )?.slice(0, 6) || [];

  const regions = [
    { key: 'all', label: { en: 'All Regions', ar: 'جميع المناطق' } },
    { key: 'arab', label: { en: 'Arab Region', ar: 'المنطقة العربية' } },
    { key: 'us', label: { en: 'United States', ar: 'الولايات المتحدة' } },
    { key: 'asian', label: { en: 'Asia', ar: 'آسيا' } },
  ];

  const isRTL = language === 'ar';

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 ${isRTL ? 'rtl' : ''}`}>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Future Skills
              </h1>
            </div>
            <nav className={`hidden md:flex items-center space-x-8 ${isRTL ? 'space-x-reverse' : ''}`}>
              <button 
                onClick={() => navigate('/browse')}
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                {t('nav.browse')}
              </button>
              <button 
                onClick={() => alert('My Learning feature coming soon!')}
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                {t('nav.my_learning')}
              </button>
              <button 
                onClick={() => alert('Challenges feature coming soon!')}
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                {t('nav.challenges')}
              </button>
              <button 
                onClick={() => navigate('/universities')}
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                {t('nav.universities')}
              </button>
              <LanguageToggle />
              <button 
                onClick={() => alert('Authentication feature coming soon!')}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                {t('nav.get_started')}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                {t('hero.title_part1')}
              </span>
              <br />
              <span className="text-gray-900">{t('hero.title_part2')}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>
          </div>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className={`absolute top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 ${isRTL ? 'right-4' : 'left-4'}`} />
              <input
                type="text"
                placeholder={t('hero.search_placeholder')}
                className={`w-full py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg bg-white/90 backdrop-blur-sm ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'}`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">500+</h3>
              <p className="text-gray-600">{t('stats.challenges')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">50k+</h3>
              <p className="text-gray-600">{t('stats.skills_mastered')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">95%</h3>
              <p className="text-gray-600">{t('stats.success_rate')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Status - Mock for demo */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <SubscriptionStatus 
            planName="Free"
            coursesUsed={1}
            maxCourses={2}
            isArabic={isRTL}
          />
        </div>
      </section>

      {/* Search Results or Main Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {searchTerm ? (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                {t('section.search_results')} "{searchTerm}"
              </h3>
              {searchLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                      <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  {searchResults?.skills && searchResults.skills.length > 0 && (
                    <div className="mb-12">
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">Skills</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {searchResults.skills.map((skill) => (
                          <SkillCard 
                            key={skill.id} 
                            skill={skill}
                            onClick={() => navigate(`/skill/${skill.id}`)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  {searchResults?.universities && searchResults.universities.length > 0 && (
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">{t('section.universities')}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {searchResults.universities.map((university) => (
                          <UniversityCard 
                            key={university.id} 
                            university={university}
                            onClick={() => navigate(`/university/${university.id}`)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div>
              {/* Categories Section */}
              <div className="mb-16">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold text-gray-900">{t('section.explore_categories')}</h3>
                  <button 
                    onClick={() => navigate('/browse')}
                    className={`flex items-center text-indigo-600 hover:text-indigo-700 font-medium ${isRTL ? 'space-x-reverse' : ''} space-x-1`}
                  >
                    {t('common.view_all')} <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
                
                {categoriesLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
                        <div className="w-12 h-12 bg-gray-200 rounded-xl mb-4"></div>
                        <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoriesData?.categories?.slice(0, 6).map((category) => (
                      <CategoryCard
                        key={category.id}
                        category={category}
                        skillCount={skillsData?.skills?.filter(s => s.category_id === category.id)?.length || 0}
                        onClick={() => navigate(`/browse?category=${category.id}`)}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Universities Section */}
              <div className="mb-16">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">{t('section.universities')}</h3>
                  <div className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <select
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {regions.map((region) => (
                        <option key={region.key} value={region.key}>
                          {(region.label as any)[language] || region.label.en}
                        </option>
                      ))}
                    </select>
                    <button 
                      onClick={() => navigate('/universities')}
                      className={`flex items-center text-indigo-600 hover:text-indigo-700 font-medium ${isRTL ? 'space-x-reverse' : ''} space-x-1`}
                    >
                      {t('common.view_all')} <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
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
                        <div className="h-3 bg-gray-200 rounded w-2/3"></div>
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
              </div>

              {/* Featured Skills Section */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold text-gray-900">{t('section.featured_skills')}</h3>
                  <button 
                    onClick={() => navigate('/browse')}
                    className={`flex items-center text-indigo-600 hover:text-indigo-700 font-medium ${isRTL ? 'space-x-reverse' : ''} space-x-1`}
                  >
                    {t('common.view_all')} <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
                
                {skillsLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSkills.map((skill) => (
                      <SkillCard 
                        key={skill.id} 
                        skill={skill}
                        onClick={() => navigate(`/skill/${skill.id}`)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-xl font-bold">Future Skills</h4>
            </div>
            <p className="text-gray-400">© 2024 Future Skills. {t('footer.tagline')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
