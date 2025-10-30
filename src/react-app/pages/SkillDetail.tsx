import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Clock, Award, Target, Play } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import LanguageToggle from '@/react-app/components/LanguageToggle';

interface Skill {
  id: number;
  name: string;
  localized_name: string;
  description: string;
  localized_description: string;
  difficulty_level: string;
  estimated_time_minutes: number;
  category_name: string;
  category_color: string;
  category_icon: string;
}

interface Challenge {
  id: number;
  title: string;
  description: string;
  challenge_type: string;
  difficulty_level: string;
  points: number;
  time_limit_minutes: number;
}

export default function SkillDetail() {
  const { skillId } = useParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const [skill, setSkill] = useState<Skill | null>(null);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isRTL = language === 'ar';

  useEffect(() => {
    const fetchSkillData = async () => {
      try {
        setLoading(true);
        
        // Fetch skill details
        const skillResponse = await fetch(`/api/skills/${skillId}?lang=${language}`);
        if (!skillResponse.ok) throw new Error('Failed to fetch skill');
        const skillData = await skillResponse.json();
        setSkill(skillData.skill);

        // Mock challenges data - in real app would fetch from API
        const mockChallenges: Challenge[] = [
          {
            id: 1,
            title: `${skillData.skill.localized_name} Basics Quiz`,
            description: `Test your understanding of ${skillData.skill.localized_name} fundamentals`,
            challenge_type: 'quiz',
            difficulty_level: 'beginner',
            points: 50,
            time_limit_minutes: 15
          },
          {
            id: 2,
            title: `${skillData.skill.localized_name} Practical Project`,
            description: `Build a real project using ${skillData.skill.localized_name}`,
            challenge_type: 'project',
            difficulty_level: 'intermediate',
            points: 150,
            time_limit_minutes: 120
          },
          {
            id: 3,
            title: `${skillData.skill.localized_name} Advanced Challenge`,
            description: `Advanced problem-solving with ${skillData.skill.localized_name}`,
            challenge_type: 'coding',
            difficulty_level: 'advanced',
            points: 250,
            time_limit_minutes: 90
          }
        ];
        setChallenges(mockChallenges);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (skillId) {
      fetchSkillData();
    }
  }, [skillId, language]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-50';
      case 'intermediate': return 'text-yellow-600 bg-yellow-50';
      case 'advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getChallengeTypeIcon = (type: string) => {
    switch (type) {
      case 'quiz': return '📝';
      case 'coding': return '💻';
      case 'project': return '🏗️';
      case 'simulation': return '🎯';
      default: return '📚';
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 ${isRTL ? 'rtl' : ''}`}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
            <p className="text-gray-600">{t('common.loading')}</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !skill) {
    return (
      <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 ${isRTL ? 'rtl' : ''}`}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error || 'Skill not found'}</p>
            <button 
              onClick={() => navigate('/browse')}
              className="text-indigo-600 hover:text-indigo-700"
            >
              ← Back to Browse
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 ${isRTL ? 'rtl' : ''}`}>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
              <button 
                onClick={() => navigate('/browse')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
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

      {/* Skill Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl"
                style={{ backgroundColor: skill.category_color || '#6366f1' }}
              >
                {skill.category_icon || '🎯'}
              </div>
              <div className="flex-1">
                <div className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-sm text-gray-500">{skill.category_name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(skill.difficulty_level)}`}>
                    {t(`difficulty.${skill.difficulty_level}`)}
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-3">{skill.localized_name}</h1>
                <p className="text-lg text-gray-600 mb-6">{skill.localized_description}</p>
                
                <div className={`flex items-center gap-6 text-sm text-gray-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Clock className="w-4 h-4" />
                    <span>{skill.estimated_time_minutes} {t('common.minutes')}</span>
                  </div>
                  <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Target className="w-4 h-4" />
                    <span>{challenges.length} challenges</span>
                  </div>
                  <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Award className="w-4 h-4" />
                    <span>{challenges.reduce((sum, c) => sum + c.points, 0)} {t('common.points')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Challenges</h2>
          
          <div className="space-y-4">
            {challenges.map((challenge) => (
              <div key={challenge.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-lg">
                      {getChallengeTypeIcon(challenge.challenge_type)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
                      <p className="text-gray-600 text-sm">{challenge.description}</p>
                      <div className={`flex items-center gap-4 mt-2 text-xs text-gray-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className={`px-2 py-1 rounded-full ${getDifficultyColor(challenge.difficulty_level)}`}>
                          {t(`difficulty.${challenge.difficulty_level}`)}
                        </span>
                        <span>{challenge.points} {t('common.points')}</span>
                        <span>{challenge.time_limit_minutes} {t('common.minutes')}</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate(`/challenge/${challenge.id}`)}
                    className={`flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <Play className="w-4 h-4" />
                    Start
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Start Learning CTA */}
          <div className="mt-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Master {skill.localized_name}?</h3>
            <p className="text-lg mb-6 opacity-90">Complete all challenges to earn your skill badge and advance your career.</p>
            <button 
              onClick={() => navigate(`/challenge/${challenges[0]?.id}`)}
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Start Learning Journey
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
