import React, { createContext, useContext, useState, useEffect } from 'react';
import type { SupportedLanguage, LanguageContextType } from '@/shared/types';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Header
    'nav.browse': 'Browse',
    'nav.my_learning': 'My Learning',
    'nav.challenges': 'Challenges',
    'nav.universities': 'Universities',
    'nav.get_started': 'Get Started',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    
    // Hero section
    'hero.title_part1': 'Master the Skills',
    'hero.title_part2': 'of Tomorrow',
    'hero.subtitle': 'Learn future-critical skills through interactive challenges, real-world projects, and expert-guided learning paths.',
    'hero.search_placeholder': 'Search for skills, topics, or challenges...',
    
    // Stats
    'stats.challenges': 'Interactive Challenges',
    'stats.skills_mastered': 'Skills Mastered',
    'stats.success_rate': 'Success Rate',
    
    // Sections
    'section.explore_categories': 'Explore Categories',
    'section.featured_skills': 'Featured Skills',
    'section.search_results': 'Search Results for',
    'section.universities': 'Top Universities',
    'section.your_university': 'Your University',
    
    // Cards
    'card.skills_count': 'skills',
    'card.learners_count': 'learners',
    'card.explore': 'Explore →',
    'card.start_learning': 'Start Learning →',
    'card.join_university': 'Join →',
    'card.view_profile': 'View Profile →',
    
    // Difficulty levels
    'difficulty.beginner': 'Beginner',
    'difficulty.intermediate': 'Intermediate',
    'difficulty.advanced': 'Advanced',
    
    // Subscription
    'subscription.free': 'Free',
    'subscription.premium': 'Premium',
    'subscription.courses_left': 'courses left this month',
    'subscription.unlimited': 'Unlimited access',
    'subscription.upgrade': 'Upgrade to Premium',
    
    // University verification
    'verification.pending': 'Verification Pending',
    'verification.verified': 'Verified Student',
    'verification.rejected': 'Verification Failed',
    
    // Common
    'common.view_all': 'View All',
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.minutes': 'minutes',
    'common.hours': 'hours',
    'common.points': 'points',
    
    // Footer
    'footer.tagline': 'Built for tomorrow\'s leaders.',
    
    // Navigation
    'nav.back_home': 'Home',
    
    // Browse page
    'browse.title': 'Browse Skills',
    'browse.search_placeholder': 'Search skills...',
    'browse.all_categories': 'All Categories',
    'browse.showing_results': 'Showing',
    'browse.no_results': 'No skills found',
    'browse.try_different_search': 'Try a different search term or category',
    
    // Universities page
    'universities.title': 'University Community',
    'universities.subtitle': 'Join your university\'s learning community and compete with fellow students.',
    'universities.search_placeholder': 'Search universities or countries...',
    'universities.showing_results': 'Showing',
    'universities.no_results': 'No universities found',
    'universities.try_different_search': 'Try a different search term or region',
    'universities.cta_title': 'Don\'t see your university?',
    'universities.cta_description': 'Help us add your institution to our growing network of academic partners.',
    'universities.cta_button': 'Request University',
  },
  ar: {
    // Header
    'nav.browse': 'تصفح',
    'nav.my_learning': 'تعلمي',
    'nav.challenges': 'التحديات',
    'nav.universities': 'الجامعات',
    'nav.get_started': 'ابدأ الآن',
    'nav.login': 'تسجيل الدخول',
    'nav.signup': 'إنشاء حساب',
    
    // Hero section
    'hero.title_part1': 'أتقن مهارات',
    'hero.title_part2': 'المستقبل',
    'hero.subtitle': 'تعلم المهارات المستقبلية الحاسمة من خلال التحديات التفاعلية والمشاريع الواقعية والمسارات التعليمية الموجهة من قبل الخبراء.',
    'hero.search_placeholder': 'ابحث عن المهارات أو المواضيع أو التحديات...',
    
    // Stats
    'stats.challenges': 'تحدي تفاعلي',
    'stats.skills_mastered': 'مهارة متقنة',
    'stats.success_rate': 'معدل النجاح',
    
    // Sections
    'section.explore_categories': 'استكشف الفئات',
    'section.featured_skills': 'المهارات المميزة',
    'section.search_results': 'نتائج البحث عن',
    'section.universities': 'أفضل الجامعات',
    'section.your_university': 'جامعتك',
    
    // Cards
    'card.skills_count': 'مهارات',
    'card.learners_count': 'متعلم',
    'card.explore': 'استكشف ←',
    'card.start_learning': 'ابدأ التعلم ←',
    'card.join_university': 'انضم ←',
    'card.view_profile': 'عرض الملف ←',
    
    // Difficulty levels
    'difficulty.beginner': 'مبتدئ',
    'difficulty.intermediate': 'متوسط',
    'difficulty.advanced': 'متقدم',
    
    // Subscription
    'subscription.free': 'مجاني',
    'subscription.premium': 'بريميوم',
    'subscription.courses_left': 'دورات متبقية هذا الشهر',
    'subscription.unlimited': 'وصول غير محدود',
    'subscription.upgrade': 'ترقية إلى بريميوم',
    
    // University verification
    'verification.pending': 'التحقق معلق',
    'verification.verified': 'طالب محقق',
    'verification.rejected': 'فشل التحقق',
    
    // Common
    'common.view_all': 'عرض الكل',
    'common.loading': 'جار التحميل...',
    'common.error': 'حدث خطأ',
    'common.minutes': 'دقائق',
    'common.hours': 'ساعات',
    'common.points': 'نقاط',
    
    // Footer
    'footer.tagline': 'مبني لقادة المستقبل.',
    
    // Navigation
    'nav.back_home': 'الرئيسية',
    
    // Browse page
    'browse.title': 'تصفح المهارات',
    'browse.search_placeholder': 'ابحث عن المهارات...',
    'browse.all_categories': 'جميع الفئات',
    'browse.showing_results': 'عرض',
    'browse.no_results': 'لم يتم العثور على مهارات',
    'browse.try_different_search': 'جرب مصطلح بحث أو فئة مختلفة',
    
    // Universities page
    'universities.title': 'مجتمع الجامعات',
    'universities.subtitle': 'انضم إلى مجتمع التعلم في جامعتك وتنافس مع زملائك الطلاب.',
    'universities.search_placeholder': 'ابحث عن الجامعات أو البلدان...',
    'universities.showing_results': 'عرض',
    'universities.no_results': 'لم يتم العثور على جامعات',
    'universities.try_different_search': 'جرب مصطلح بحث أو منطقة مختلفة',
    'universities.cta_title': 'لا ترى جامعتك؟',
    'universities.cta_description': 'ساعدنا في إضافة مؤسستك إلى شبكتنا المتنامية من الشركاء الأكاديميين.',
    'universities.cta_button': 'طلب إضافة جامعة',
  },
  fr: {
    // Header
    'nav.browse': 'Parcourir',
    'nav.my_learning': 'Mon apprentissage',
    'nav.challenges': 'Défis',
    'nav.universities': 'Universités',
    'nav.get_started': 'Commencer',
    'nav.login': 'Connexion',
    'nav.signup': 'S\'inscrire',
    'nav.back_home': 'Accueil',
    
    // Hero section
    'hero.title_part1': 'Maîtrisez les compétences',
    'hero.title_part2': 'de demain',
    'hero.subtitle': 'Apprenez les compétences critiques pour l\'avenir à travers des défis interactifs, des projets du monde réel et des parcours d\'apprentissage guidés par des experts.',
    'hero.search_placeholder': 'Rechercher des compétences, sujets ou défis...',
    
    // Stats
    'stats.challenges': 'Défis interactifs',
    'stats.skills_mastered': 'Compétences maîtrisées',
    'stats.success_rate': 'Taux de succès',
    
    // Sections
    'section.explore_categories': 'Explorer les catégories',
    'section.featured_skills': 'Compétences vedettes',
    'section.search_results': 'Résultats de recherche pour',
    'section.universities': 'Meilleures universités',
    'section.your_university': 'Votre université',
    
    // Cards
    'card.skills_count': 'compétences',
    'card.learners_count': 'apprenants',
    'card.explore': 'Explorer →',
    'card.start_learning': 'Commencer →',
    'card.join_university': 'Rejoindre →',
    'card.view_profile': 'Voir le profil →',
    
    // Difficulty levels
    'difficulty.beginner': 'Débutant',
    'difficulty.intermediate': 'Intermédiaire',
    'difficulty.advanced': 'Avancé',
    
    // Subscription
    'subscription.free': 'Gratuit',
    'subscription.premium': 'Premium',
    'subscription.courses_left': 'cours restants ce mois',
    'subscription.unlimited': 'Accès illimité',
    'subscription.upgrade': 'Passer à Premium',
    
    // University verification
    'verification.pending': 'Vérification en attente',
    'verification.verified': 'Étudiant vérifié',
    'verification.rejected': 'Vérification échouée',
    
    // Common
    'common.view_all': 'Tout voir',
    'common.loading': 'Chargement...',
    'common.error': 'Une erreur s\'est produite',
    'common.minutes': 'minutes',
    'common.hours': 'heures',
    'common.points': 'points',
    
    // Footer
    'footer.tagline': 'Conçu pour les leaders de demain.',
    
    // Browse page
    'browse.title': 'Parcourir les compétences',
    'browse.search_placeholder': 'Rechercher des compétences...',
    'browse.all_categories': 'Toutes les catégories',
    'browse.showing_results': 'Affichage',
    'browse.no_results': 'Aucune compétence trouvée',
    'browse.try_different_search': 'Essayez un terme de recherche ou une catégorie différente',
    
    // Universities page
    'universities.title': 'Communauté universitaire',
    'universities.subtitle': 'Rejoignez la communauté d\'apprentissage de votre université et rivalisez avec vos camarades étudiants.',
    'universities.search_placeholder': 'Rechercher des universités ou des pays...',
    'universities.showing_results': 'Affichage',
    'universities.no_results': 'Aucune université trouvée',
    'universities.try_different_search': 'Essayez un terme de recherche ou une région différente',
    'universities.cta_title': 'Vous ne voyez pas votre université?',
    'universities.cta_description': 'Aidez-nous à ajouter votre institution à notre réseau croissant de partenaires académiques.',
    'universities.cta_button': 'Demander une université',
  },
  es: {
    // Header
    'nav.browse': 'Explorar',
    'nav.my_learning': 'Mi aprendizaje',
    'nav.challenges': 'Desafíos',
    'nav.universities': 'Universidades',
    'nav.get_started': 'Comenzar',
    'nav.login': 'Iniciar sesión',
    'nav.signup': 'Registrarse',
    'nav.back_home': 'Inicio',
    
    // Hero section
    'hero.title_part1': 'Domina las habilidades',
    'hero.title_part2': 'del mañana',
    'hero.subtitle': 'Aprende habilidades críticas para el futuro a través de desafíos interactivos, proyectos del mundo real y rutas de aprendizaje guiadas por expertos.',
    'hero.search_placeholder': 'Buscar habilidades, temas o desafíos...',
    
    // Stats
    'stats.challenges': 'Desafíos interactivos',
    'stats.skills_mastered': 'Habilidades dominadas',
    'stats.success_rate': 'Tasa de éxito',
    
    // Sections
    'section.explore_categories': 'Explorar categorías',
    'section.featured_skills': 'Habilidades destacadas',
    'section.search_results': 'Resultados de búsqueda para',
    'section.universities': 'Mejores universidades',
    'section.your_university': 'Tu universidad',
    
    // Cards
    'card.skills_count': 'habilidades',
    'card.learners_count': 'estudiantes',
    'card.explore': 'Explorar →',
    'card.start_learning': 'Comenzar →',
    'card.join_university': 'Unirse →',
    'card.view_profile': 'Ver perfil →',
    
    // Difficulty levels
    'difficulty.beginner': 'Principiante',
    'difficulty.intermediate': 'Intermedio',
    'difficulty.advanced': 'Avanzado',
    
    // Subscription
    'subscription.free': 'Gratis',
    'subscription.premium': 'Premium',
    'subscription.courses_left': 'cursos restantes este mes',
    'subscription.unlimited': 'Acceso ilimitado',
    'subscription.upgrade': 'Actualizar a Premium',
    
    // University verification
    'verification.pending': 'Verificación pendiente',
    'verification.verified': 'Estudiante verificado',
    'verification.rejected': 'Verificación fallida',
    
    // Common
    'common.view_all': 'Ver todo',
    'common.loading': 'Cargando...',
    'common.error': 'Ocurrió un error',
    'common.minutes': 'minutos',
    'common.hours': 'horas',
    'common.points': 'puntos',
    
    // Footer
    'footer.tagline': 'Construido para los líderes del mañana.',
    
    // Browse page
    'browse.title': 'Explorar habilidades',
    'browse.search_placeholder': 'Buscar habilidades...',
    'browse.all_categories': 'Todas las categorías',
    'browse.showing_results': 'Mostrando',
    'browse.no_results': 'No se encontraron habilidades',
    'browse.try_different_search': 'Prueba un término de búsqueda o categoría diferente',
    
    // Universities page
    'universities.title': 'Comunidad universitaria',
    'universities.subtitle': 'Únete a la comunidad de aprendizaje de tu universidad y compite con tus compañeros estudiantes.',
    'universities.search_placeholder': 'Buscar universidades o países...',
    'universities.showing_results': 'Mostrando',
    'universities.no_results': 'No se encontraron universidades',
    'universities.try_different_search': 'Prueba un término de búsqueda o región diferente',
    'universities.cta_title': '¿No ves tu universidad?',
    'universities.cta_description': 'Ayúdanos a agregar tu institución a nuestra red creciente de socios académicos.',
    'universities.cta_button': 'Solicitar universidad',
  },
  zh: {
    // Header
    'nav.browse': '浏览',
    'nav.my_learning': '我的学习',
    'nav.challenges': '挑战',
    'nav.universities': '大学',
    'nav.get_started': '开始',
    'nav.login': '登录',
    'nav.signup': '注册',
    'nav.back_home': '首页',
    
    // Hero section
    'hero.title_part1': '掌握未来',
    'hero.title_part2': '的技能',
    'hero.subtitle': '通过互动挑战、现实世界项目和专家指导的学习路径，学习未来关键技能。',
    'hero.search_placeholder': '搜索技能、主题或挑战...',
    
    // Stats
    'stats.challenges': '互动挑战',
    'stats.skills_mastered': '掌握的技能',
    'stats.success_rate': '成功率',
    
    // Common
    'common.view_all': '查看全部',
    'common.loading': '加载中...',
    'common.error': '出现错误',
    'common.minutes': '分钟',
    'common.hours': '小时',
    'common.points': '积分',
    
    // Footer
    'footer.tagline': '为明天的领导者而建。',
    
    // Browse page
    'browse.title': '浏览技能',
    'browse.search_placeholder': '搜索技能...',
    'browse.all_categories': '所有类别',
    'browse.showing_results': '显示',
    'browse.no_results': '未找到技能',
    'browse.try_different_search': '尝试不同的搜索词或类别',
    
    // Universities page
    'universities.title': '大学社区',
    'universities.subtitle': '加入您的大学学习社区，与同学竞争。',
    'universities.search_placeholder': '搜索大学或国家...',
    'universities.showing_results': '显示',
    'universities.no_results': '未找到大学',
    'universities.try_different_search': '尝试不同的搜索词或地区',
    'universities.cta_title': '没有看到您的大学？',
    'universities.cta_description': '帮助我们将您的机构添加到我们不断增长的学术合作伙伴网络中。',
    'universities.cta_button': '请求大学',
    
    // Sections and Cards - basic translations
    'section.explore_categories': '探索类别',
    'section.featured_skills': '精选技能',
    'section.universities': '顶尖大学',
    'card.skills_count': '技能',
    'card.learners_count': '学习者',
    'card.explore': '探索 →',
    'card.start_learning': '开始学习 →',
    'card.join_university': '加入 →',
    'difficulty.beginner': '初级',
    'difficulty.intermediate': '中级',
    'difficulty.advanced': '高级',
    'subscription.free': '免费',
    'subscription.premium': '高级',
    'subscription.courses_left': '本月剩余课程',
    'subscription.unlimited': '无限制访问',
    'subscription.upgrade': '升级到高级版',
  },
  hi: {
    // Header
    'nav.browse': 'ब्राउज़',
    'nav.my_learning': 'मेरा सीखना',
    'nav.challenges': 'चुनौतियां',
    'nav.universities': 'विश्वविद्यालय',
    'nav.get_started': 'शुरू करें',
    'nav.login': 'लॉगिन',
    'nav.signup': 'साइनअप',
    'nav.back_home': 'होम',
    
    // Hero section
    'hero.title_part1': 'कल के',
    'hero.title_part2': 'कौशल में महारत',
    'hero.subtitle': 'इंटरैक्टिव चुनौतियों, वास्तविक-दुनिया की परियोजनाओं और विशेषज्ञ-निर्देशित सीखने के पथों के माध्यम से भविष्य-महत्वपूर्ण कौशल सीखें।',
    'hero.search_placeholder': 'कौशल, विषयों या चुनौतियों की खोज करें...',
    
    // Common
    'common.view_all': 'सभी देखें',
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'एक त्रुटि हुई',
    'common.minutes': 'मिनट',
    'common.hours': 'घंटे',
    'common.points': 'अंक',
    
    // Footer
    'footer.tagline': 'कल के नेताओं के लिए बनाया गया।',
    
    // Browse page
    'browse.title': 'कौशल ब्राउज़ करें',
    'browse.search_placeholder': 'कौशल खोजें...',
    'browse.all_categories': 'सभी श्रेणियां',
    'browse.showing_results': 'दिखा रहा है',
    'browse.no_results': 'कोई कौशल नहीं मिला',
    'browse.try_different_search': 'एक अलग खोज शब्द या श्रेणी आज़माएं',
    
    // Universities page
    'universities.title': 'विश्वविद्यालय समुदाय',
    'universities.subtitle': 'अपने विश्वविद्यालय के सीखने के समुदाय में शामिल हों और साथी छात्रों के साथ प्रतिस्पर्धा करें।',
    'universities.search_placeholder': 'विश्वविद्यालयों या देशों की खोज करें...',
    'universities.showing_results': 'दिखा रहा है',
    'universities.no_results': 'कोई विश्वविद्यालय नहीं मिला',
    'universities.try_different_search': 'एक अलग खोज शब्द या क्षेत्र आज़माएं',
    'universities.cta_title': 'अपना विश्वविद्यालय नहीं दिख रहा?',
    'universities.cta_description': 'हमारे बढ़ते शैक्षणिक भागीदारों के नेटवर्क में अपनी संस्था को जोड़ने में हमारी मदद करें।',
    'universities.cta_button': 'विश्वविद्यालय का अनुरोध करें',
    
    // Basic translations for other sections
    'section.explore_categories': 'श्रेणियों का अन्वेषण करें',
    'section.featured_skills': 'विशेष कौशल',
    'section.universities': 'शीर्ष विश्वविद्यालय',
    'card.skills_count': 'कौशल',
    'card.learners_count': 'शिक्षार्थी',
    'card.explore': 'अन्वेषण करें →',
    'card.start_learning': 'सीखना शुरू करें →',
    'card.join_university': 'जुड़ें →',
    'difficulty.beginner': 'शुरुआती',
    'difficulty.intermediate': 'मध्यम',
    'difficulty.advanced': 'उन्नत',
    'subscription.free': 'मुफ्त',
    'subscription.premium': 'प्रीमियम',
    'subscription.courses_left': 'इस महीने बचे कोर्स',
    'subscription.unlimited': 'असीमित पहुंच',
    'subscription.upgrade': 'प्रीमियम में अपग्रेड करें',
  },
  // Placeholder basic translations for other languages - can be expanded later
  de: {
    'nav.browse': 'Durchsuchen',
    'nav.universities': 'Universitäten',
    'nav.back_home': 'Startseite',
    'browse.title': 'Fähigkeiten durchsuchen',
    'universities.title': 'Universitätsgemeinschaft',
    'common.view_all': 'Alle anzeigen',
    'common.loading': 'Laden...',
  },
  ja: {
    'nav.browse': 'ブラウズ',
    'nav.universities': '大学',
    'nav.back_home': 'ホーム',
    'browse.title': 'スキルを閲覧',
    'universities.title': '大学コミュニティ',
    'common.view_all': 'すべて表示',
    'common.loading': '読み込み中...',
  },
  pt: {
    'nav.browse': 'Navegar',
    'nav.universities': 'Universidades',
    'nav.back_home': 'Início',
    'browse.title': 'Navegar habilidades',
    'universities.title': 'Comunidade universitária',
    'common.view_all': 'Ver tudo',
    'common.loading': 'Carregando...',
  },
  ru: {
    'nav.browse': 'Обзор',
    'nav.universities': 'Университеты',
    'nav.back_home': 'Домой',
    'browse.title': 'Обзор навыков',
    'universities.title': 'Университетское сообщество',
    'common.view_all': 'Посмотреть все',
    'common.loading': 'Загрузка...',
  },
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<SupportedLanguage>(() => {
    const stored = localStorage.getItem('language');
    return (stored as SupportedLanguage) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const t = (key: string): string => {
    const langTranslations = translations[language];
    if (langTranslations && key in langTranslations) {
      return (langTranslations as any)[key];
    }
    const englishTranslations = translations.en;
    if (key in englishTranslations) {
      return (englishTranslations as any)[key];
    }
    return key;
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
