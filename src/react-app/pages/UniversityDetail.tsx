import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Users, Globe, Mail, Check } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import LanguageToggle from '@/react-app/components/LanguageToggle';

interface University {
  id: number;
  name: string;
  name_ar: string;
  region: string;
  country: string;
  domain: string;
  website_url: string;
  logo_url: string;
  description: string;
  description_ar: string;
  member_count: number;
}

interface LeaderboardEntry {
  user_id: string;
  total_points: number;
  monthly_points: number;
  badge_count: number;
  rank: number;
}

export default function UniversityDetail() {
  const { universityId } = useParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const [university, setUniversity] = useState<University | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [isJoining, setIsJoining] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
  const [verificationMethod, setVerificationMethod] = useState<'email' | 'student_id'>('email');
  const [verificationData, setVerificationData] = useState('');

  const isRTL = language === 'ar';

  useEffect(() => {
    const fetchUniversityData = async () => {
      try {
        setLoading(true);
        
        // Fetch university details
        const universityResponse = await fetch(`/api/universities/${universityId}`);
        if (!universityResponse.ok) throw new Error('Failed to fetch university');
        const universityData = await universityResponse.json();
        setUniversity(universityData.university);

        // Fetch leaderboard
        const leaderboardResponse = await fetch(`/api/universities/${universityId}/leaderboard`);
        if (!leaderboardResponse.ok) throw new Error('Failed to fetch leaderboard');
        
        // Mock some user data for the leaderboard
        const mockLeaderboard: LeaderboardEntry[] = [
          { user_id: 'student1', total_points: 2850, monthly_points: 450, badge_count: 12, rank: 1 },
          { user_id: 'student2', total_points: 2720, monthly_points: 380, badge_count: 11, rank: 2 },
          { user_id: 'student3', total_points: 2680, monthly_points: 420, badge_count: 10, rank: 3 },
          { user_id: 'student4', total_points: 2550, monthly_points: 350, badge_count: 9, rank: 4 },
          { user_id: 'student5', total_points: 2480, monthly_points: 320, badge_count: 8, rank: 5 },
        ];
        setLeaderboard(mockLeaderboard);
      } catch (err) {
        console.error('Error fetching university data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (universityId) {
      fetchUniversityData();
    }
  }, [universityId]);

  const handleJoinUniversity = async () => {
    if (!verificationData.trim()) {
      alert('Please enter your verification data');
      return;
    }

    setIsJoining(true);
    
    try {
      // Mock API call - in real app would make actual request
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setHasJoined(true);
      alert(`Verification request submitted! We'll verify your ${verificationMethod === 'email' ? 'email' : 'student ID'} and notify you once approved.`);
    } catch (err) {
      alert('Failed to join university. Please try again.');
    } finally {
      setIsJoining(false);
    }
  };

  const getUserDisplayName = (userId: string) => {
    // Mock user names - in real app would fetch from user service
    const names: Record<string, string> = {
      'student1': 'Alex Chen',
      'student2': 'Sarah Johnson',
      'student3': 'Ahmed Al-Rashid',
      'student4': 'Maria Garcia',
      'student5': 'Yuki Tanaka',
    };
    return names[userId] || `Student ${userId.slice(-4)}`;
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

  if (!university) {
    return (
      <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 ${isRTL ? 'rtl' : ''}`}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-red-600 mb-4">University not found</p>
            <button 
              onClick={() => navigate('/universities')}
              className="text-indigo-600 hover:text-indigo-700"
            >
              ← Back to Universities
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
                onClick={() => navigate('/universities')}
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

      {/* University Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden">
                {university.logo_url ? (
                  <img src={university.logo_url} alt={university.name} className="w-16 h-16 object-contain" />
                ) : (
                  <div className="text-2xl font-bold text-gray-400">
                    {university.name.charAt(0)}
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {language === 'ar' && university.name_ar ? university.name_ar : university.name}
                </h1>
                <p className="text-lg text-gray-600 mb-4">
                  {language === 'ar' && university.description_ar ? university.description_ar : university.description}
                </p>
                <div className={`flex items-center gap-6 text-sm text-gray-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Globe className="w-4 h-4" />
                    <span>{university.country}</span>
                  </div>
                  <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Users className="w-4 h-4" />
                    <span>{university.member_count} members</span>
                  </div>
                  <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Mail className="w-4 h-4" />
                    <span>{university.domain}</span>
                  </div>
                  {university.website_url && (
                    <a 
                      href={university.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-700"
                    >
                      Visit Website →
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Join University Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">
                {hasJoined ? 'Verification Pending' : 'Join This University'}
              </h3>
              
              {hasJoined ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6 text-yellow-600" />
                  </div>
                  <p className="text-gray-600 mb-4">Your verification request has been submitted.</p>
                  <p className="text-sm text-gray-500">We'll verify your information and notify you once approved.</p>
                </div>
              ) : (
                <>
                  <p className="text-gray-600 mb-6">
                    Verify your student status to join {university.name} and access exclusive challenges and compete with your peers.
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Verification Method
                      </label>
                      <select
                        value={verificationMethod}
                        onChange={(e) => setVerificationMethod(e.target.value as 'email' | 'student_id')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="email">University Email</option>
                        <option value="student_id">Student ID</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {verificationMethod === 'email' ? 'University Email' : 'Student ID'}
                      </label>
                      <input
                        type={verificationMethod === 'email' ? 'email' : 'text'}
                        value={verificationData}
                        onChange={(e) => setVerificationData(e.target.value)}
                        placeholder={
                          verificationMethod === 'email' 
                            ? `your.name@${university.domain}`
                            : 'Enter your student ID'
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    
                    <button
                      onClick={handleJoinUniversity}
                      disabled={isJoining || !verificationData.trim()}
                      className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {isJoining ? 'Joining...' : 'Join University'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Leaderboard */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-6">University Leaderboard</h3>
              
              <div className="space-y-3">
                {leaderboard.map((entry) => (
                  <div key={entry.user_id} className={`flex items-center justify-between p-4 rounded-lg border ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        entry.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                        entry.rank === 2 ? 'bg-gray-100 text-gray-700' :
                        entry.rank === 3 ? 'bg-orange-100 text-orange-700' :
                        'bg-indigo-100 text-indigo-700'
                      }`}>
                        {entry.rank}
                      </div>
                      <div>
                        <div className="font-medium">{getUserDisplayName(entry.user_id)}</div>
                        <div className="text-sm text-gray-500">
                          {entry.badge_count} badges earned
                        </div>
                      </div>
                    </div>
                    
                    <div className={`text-right ${isRTL ? 'text-left' : ''}`}>
                      <div className="font-semibold text-indigo-600">{entry.total_points.toLocaleString()} pts</div>
                      <div className="text-sm text-green-600">+{entry.monthly_points} this month</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-indigo-50 rounded-lg text-center">
                <p className="text-indigo-700 font-medium">
                  Compete with your peers and climb the leaderboard!
                </p>
                <p className="text-indigo-600 text-sm mt-1">
                  Complete challenges to earn points and badges
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
