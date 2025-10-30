import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useLanguage } from '@/react-app/contexts/LanguageContext';
import LanguageToggle from '@/react-app/components/LanguageToggle';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
}

interface Challenge {
  id: number;
  title: string;
  description: string;
  challenge_type: string;
  difficulty_level: string;
  points: number;
  time_limit_minutes: number;
  questions: Question[];
}

export default function Challenge() {
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);

  const isRTL = language === 'ar';

  useEffect(() => {
    const fetchChallenge = async () => {
      try {
        setLoading(true);
        
        // Mock challenge data - in real app would fetch from API
        const mockChallenge: Challenge = {
          id: parseInt(challengeId || '1'),
          title: 'React Fundamentals Quiz',
          description: 'Test your understanding of React basics including components, props, and state management.',
          challenge_type: 'quiz',
          difficulty_level: 'beginner',
          points: 100,
          time_limit_minutes: 15,
          questions: [
            {
              id: 1,
              question: 'What is JSX in React?',
              options: [
                'JavaScript XML syntax extension',
                'A React library',
                'A JavaScript framework',
                'A CSS preprocessor'
              ],
              correct_answer: 0,
              explanation: 'JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files.'
            },
            {
              id: 2,
              question: 'Which hook is used to manage state in functional components?',
              options: [
                'useEffect',
                'useState',
                'useContext',
                'useReducer'
              ],
              correct_answer: 1,
              explanation: 'useState is the primary hook for managing local state in functional components.'
            },
            {
              id: 3,
              question: 'What is the purpose of useEffect hook?',
              options: [
                'To manage component state',
                'To handle side effects',
                'To create context',
                'To optimize performance'
              ],
              correct_answer: 1,
              explanation: 'useEffect is used to handle side effects like API calls, subscriptions, and DOM manipulation.'
            },
            {
              id: 4,
              question: 'How do you pass data from parent to child component?',
              options: [
                'Through state',
                'Through context',
                'Through props',
                'Through refs'
              ],
              correct_answer: 2,
              explanation: 'Props are the primary way to pass data from parent components to child components.'
            },
            {
              id: 5,
              question: 'What is the virtual DOM?',
              options: [
                'A copy of the real DOM',
                'A React component',
                'A JavaScript object representation of the DOM',
                'A CSS framework'
              ],
              correct_answer: 2,
              explanation: 'The virtual DOM is a JavaScript object representation of the real DOM that React uses for efficient updates.'
            }
          ]
        };
        
        setChallenge(mockChallenge);
        setTimeLeft(mockChallenge.time_limit_minutes * 60); // Convert to seconds
        setAnswers(new Array(mockChallenge.questions.length).fill(-1));
      } catch (err) {
        console.error('Error loading challenge:', err);
      } finally {
        setLoading(false);
      }
    };

    if (challengeId) {
      fetchChallenge();
    }
  }, [challengeId]);

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResults) {
      handleSubmit();
    }
  }, [timeLeft, showResults]);

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < (challenge?.questions.length || 0) - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    if (!challenge) return 0;
    const correctAnswers = answers.filter((answer, index) => 
      answer === challenge.questions[index].correct_answer
    ).length;
    return Math.round((correctAnswers / challenge.questions.length) * challenge.points);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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

  if (!challenge) {
    return (
      <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 ${isRTL ? 'rtl' : ''}`}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-red-600 mb-4">Challenge not found</p>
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

  if (showResults) {
    const score = calculateScore();
    const correctAnswers = answers.filter((answer, index) => 
      answer === challenge.questions[index].correct_answer
    ).length;

    return (
      <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 ${isRTL ? 'rtl' : ''}`}>
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                <h1 className="text-xl font-bold">Future Skills</h1>
              </div>
              <LanguageToggle />
            </div>
          </div>
        </header>

        {/* Results */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Challenge Completed!</h1>
              <p className="text-lg text-gray-600">Great job on completing the {challenge.title}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-indigo-50 rounded-xl p-6">
                <div className="text-2xl font-bold text-indigo-600">{score}</div>
                <div className="text-gray-600">Points Earned</div>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <div className="text-2xl font-bold text-green-600">{correctAnswers}/{challenge.questions.length}</div>
                <div className="text-gray-600">Correct Answers</div>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="text-2xl font-bold text-blue-600">{Math.round((correctAnswers / challenge.questions.length) * 100)}%</div>
                <div className="text-gray-600">Accuracy</div>
              </div>
            </div>

            {/* Answer Review */}
            <div className="mb-8 text-left">
              <h3 className="text-xl font-semibold mb-4">Review Your Answers</h3>
              <div className="space-y-4">
                {challenge.questions.map((question, index) => (
                  <div key={question.id} className="border rounded-lg p-4">
                    <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="flex-shrink-0">
                        {answers[index] === question.correct_answer ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium mb-2">{question.question}</p>
                        <p className="text-sm text-gray-600 mb-2">
                          Your answer: {answers[index] >= 0 ? question.options[answers[index]] : 'Not answered'}
                        </p>
                        <p className="text-sm text-green-600 mb-2">
                          Correct answer: {question.options[question.correct_answer]}
                        </p>
                        <p className="text-sm text-gray-500">{question.explanation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`flex gap-4 justify-center ${isRTL ? 'flex-row-reverse' : ''}`}>
              <button 
                onClick={() => navigate('/browse')}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Browse More Skills
              </button>
              <button 
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Retake Challenge
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = challenge.questions[currentQuestion];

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
              <div className={`flex items-center gap-2 text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Clock className="w-4 h-4" />
                <span className={timeLeft < 60 ? 'text-red-600 font-medium' : 'text-gray-600'}>
                  {formatTime(timeLeft)}
                </span>
              </div>
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Challenge Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold">{challenge.title}</h2>
            <span className="text-sm text-gray-500">
              Question {currentQuestion + 1} of {challenge.questions.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / challenge.questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
          <h3 className="text-xl font-semibold mb-6">{currentQ.question}</h3>
          
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  answers[currentQuestion] === index
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    answers[currentQuestion] === index
                      ? 'border-indigo-500 bg-indigo-500'
                      : 'border-gray-300'
                  }`}>
                    {answers[currentQuestion] === index && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          
          <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {challenge.questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                  index === currentQuestion
                    ? 'bg-indigo-600 text-white'
                    : answers[index] >= 0
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {currentQuestion === challenge.questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Submit Challenge
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
