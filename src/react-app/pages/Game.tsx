import { useState, useEffect } from 'react';
import { Question, ZoneType, AnswerQuestionResponse } from '@/shared/types';
import { useGameState } from '@/react-app/hooks/useGameState';
import { useSound } from '@/react-app/hooks/useSound';
import GameMap from '@/react-app/components/GameMap';
import QuestionModal from '@/react-app/components/QuestionModal';
import ProgressBar from '@/react-app/components/ProgressBar';
import ResultModal from '@/react-app/components/ResultModal';
import IQTestModal from '@/react-app/components/IQTestModal';
import IQTestResultModal from '@/react-app/components/IQTestResultModal';
import LoadingSpinner from '@/react-app/components/LoadingSpinner';
import { Play, RefreshCw, Trophy, Brain, RotateCcw } from 'lucide-react';

const ALL_ZONES: ZoneType[] = ['science', 'history', 'sports', 'arts', 'puzzles', 'general_info', 'geography', 'religion', 'arabic_language', 'technology'];

export default function Game() {
  const {
    progress,
    isLoading: gameLoading,
    startNewGame,
    unlockZone,
    addScore,
    updateBotScore,
    markQuestionCompleted,
    completeGame,
    resetGame,
  } = useGameState();

  const { playSuccessSound, playErrorSound, playClickSound } = useSound();
  
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [showIQTestModal, setShowIQTestModal] = useState(false);
  const [showIQTestResultModal, setShowIQTestResultModal] = useState(false);
  const [isAnswering, setIsAnswering] = useState(false);
  const [questionsGenerated, setQuestionsGenerated] = useState(false);
  const [botProgress, setBotProgress] = useState({ zones: 0, score: 0 });
  const [newZoneUnlocked, setNewZoneUnlocked] = useState<string | null>(null);
  const [iqTestScore, setIqTestScore] = useState({ score: 0, total: 0 });

  // Bot simulation effect
  useEffect(() => {
    if (progress.unlockedZones.length === 0) return;

    const interval = setInterval(() => {
      // Bot progresses slower than player but consistently
      const botShouldProgress = Math.random() > 0.7; // 30% chance each interval
      
      if (botShouldProgress && botProgress.zones < ALL_ZONES.length) {
        const newBotZones = Math.min(botProgress.zones + 1, ALL_ZONES.length);
        const newBotScore = botProgress.score + Math.floor(Math.random() * 60) + 40; // 40-100 points per question
        
        setBotProgress({ zones: newBotZones, score: newBotScore });
        updateBotScore(newBotScore - botProgress.score);
      }
    }, 8000); // Check every 8 seconds

    return () => clearInterval(interval);
  }, [progress.unlockedZones.length, botProgress, updateBotScore]);

  // Generate questions on first load
  useEffect(() => {
    const generateInitialQuestions = async () => {
      try {
        setGameLoading(true);
        
        // Simulate question generation locally
        console.log('Generating questions locally...');
        
        // Simulate a small delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setQuestionsGenerated(true);
        setGameLoading(false);
      } catch (error) {
        console.error('Error generating questions:', error);
        setGameLoading(false);
      }
    };

    generateInitialQuestions();
  }, [questionsGenerated]);

  // Check for game completion
  useEffect(() => {
    const regularZones = ALL_ZONES.filter(zone => zone !== 'iq_test');
    if (progress.unlockedZones.length === regularZones.length && !progress.gameCompleted) {
      // Unlock IQ test zone when all regular zones are completed
      if (!progress.unlockedZones.includes('iq_test')) {
        unlockZone('iq_test');
      }
    }
  }, [progress.unlockedZones.length, progress.gameCompleted, unlockZone]);

  const handleZoneClick = async (zone: ZoneType) => {
    if (!progress.unlockedZones.includes(zone)) {
      playClickSound();
      return;
    }

    // Special handling for IQ test zone
    if (zone === 'iq_test') {
      setShowIQTestModal(true);
      playClickSound();
      return;
    }

    try {
      // Use local questions directly instead of API
      const localQuestions = [
        // Sports Questions
        {
          id: 1,
          zone_type: "sports",
          question_text: "من فاز بكأس العالم 2022؟",
          option_a: "البرازيل",
          option_b: "الأرجنتين",
          option_c: "فرنسا",
          option_d: "إسبانيا",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 2,
          zone_type: "sports",
          question_text: "ما هي اللعبة الأكثر شعبية في العالم؟",
          option_a: "كرة السلة",
          option_b: "كرة القدم",
          option_c: "التنس",
          option_d: "الجولف",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 3,
          zone_type: "sports",
          question_text: "كم عدد اللاعبين في فريق كرة القدم؟",
          option_a: "9 لاعبين",
          option_b: "10 لاعبين",
          option_c: "11 لاعبين",
          option_d: "12 لاعبين",
          correct_answer: "C",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 4,
          zone_type: "sports",
          question_text: "من هو اللاعب الذي سجل أكثر الأهداف في تاريخ كرة القدم؟",
          option_a: "بيليه",
          option_b: "كريستيانو رونالدو",
          option_c: "ليونيل ميسي",
          option_d: "روماريو",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 5,
          zone_type: "sports",
          question_text: "ما هي الرياضة التي تسمى \"ملكة الرياضات\"؟",
          option_a: "كرة القدم",
          option_b: "ألعاب القوى",
          option_c: "السباحة",
          option_d: "التنس",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // Science Questions
        {
          id: 6,
          zone_type: "science",
          question_text: "ما هي السرعة التقريبية للضوء؟",
          option_a: "300,000 كم/ث",
          option_b: "150,000 كم/ث",
          option_c: "450,000 كم/ث",
          option_d: "200,000 كم/ث",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 7,
          zone_type: "science",
          question_text: "ما هو العنصر الأكثر وفرة في القشرة الأرضية؟",
          option_a: "الحديد",
          option_b: "الأكسجين",
          option_c: "السيليكون",
          option_d: "الألمنيوم",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 8,
          zone_type: "science",
          question_text: "ما هو أكبر كوكب في المجموعة الشمسية؟",
          option_a: "الأرض",
          option_b: "المريخ",
          option_c: "المشتري",
          option_d: "زحل",
          correct_answer: "C",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 9,
          zone_type: "science",
          question_text: "ما هو اسم العملية التي تنتج بها النباتات غذاءها؟",
          option_a: "التنفس",
          option_b: "التمثيل الضوئي",
          option_c: "التخمر",
          option_d: "التحلل",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 10,
          zone_type: "science",
          question_text: "ما هو عدد العظام في جسم الإنسان البالغ؟",
          option_a: "156 عظمة",
          option_b: "206 عظمة",
          option_c: "256 عظمة",
          option_d: "306 عظمة",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // History Questions
        {
          id: 11,
          zone_type: "history",
          question_text: "من هو القائد الذي فتح الأندلس؟",
          option_a: "عقبة بن نافع",
          option_b: "طارق بن زياد",
          option_c: "موسى بن نصير",
          option_d: "عمرو بن العاص",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 12,
          zone_type: "history",
          question_text: "في أي عام بدأت الحرب العالمية الأولى؟",
          option_a: "1914",
          option_b: "1915",
          option_c: "1916",
          option_d: "1917",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 13,
          zone_type: "history",
          question_text: "من هو أول خليفة في الدولة العباسية؟",
          option_a: "أبو العباس السفاح",
          option_b: "أبو جعفر المنصور",
          option_c: "هارون الرشيد",
          option_d: "المأمون",
          correct_answer: "A",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 14,
          zone_type: "history",
          question_text: "ما هي عاصمة الدولة العثمانية؟",
          option_a: "إسطنبول",
          option_b: "أنقرة",
          option_c: "بورصة",
          option_d: "أدرنة",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 15,
          zone_type: "history",
          question_text: "في أي عام سقطت بغداد على يد المغول؟",
          option_a: "1258",
          option_b: "1260",
          option_c: "1270",
          option_d: "1280",
          correct_answer: "A",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // Arts Questions
        {
          id: 16,
          zone_type: "arts",
          question_text: "من كتب رواية \"مدن الملح\"؟",
          option_a: "عبد الرحمن منيف",
          option_b: "نجيب محفوظ",
          option_c: "غسان كنفاني",
          option_d: "طه حسين",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 17,
          zone_type: "arts",
          question_text: "من هو مؤلف \"ألف ليلة وليلة\"؟",
          option_a: "مؤلف مجهول",
          option_b: "ابن المقفع",
          option_c: "الجاحظ",
          option_d: "ابن خلدون",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 18,
          zone_type: "arts",
          question_text: "ما هي أول رواية عربية حديثة؟",
          option_a: "زينب",
          option_b: "الأيام",
          option_c: "كفاح طيبة",
          option_d: "عودة الروح",
          correct_answer: "A",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 19,
          zone_type: "arts",
          question_text: "من هو الشاعر الذي لقب بـ \"أمير الشعراء\"؟",
          option_a: "أحمد شوقي",
          option_b: "حافظ إبراهيم",
          option_c: "علي محمود طه",
          option_d: "إبراهيم ناجي",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 20,
          zone_type: "arts",
          question_text: "ما هو الفن الذي اشتهر به ليوناردو دافنشي؟",
          option_a: "النحت",
          option_b: "الرسم",
          option_c: "الموسيقى",
          option_d: "العمارة",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // Puzzles Questions
        {
          id: 21,
          zone_type: "puzzles",
          question_text: "ما هو العدد الذي إذا ضربته بنفسه وأضفت 5 يصبح 30؟",
          option_a: "5",
          option_b: "6",
          option_c: "4",
          option_d: "7",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 22,
          zone_type: "puzzles",
          question_text: "إذا كان عمر أحمد ضعف عمر علي، وعمر علي 15 سنة، فكم عمر أحمد؟",
          option_a: "25 سنة",
          option_b: "30 سنة",
          option_c: "35 سنة",
          option_d: "40 سنة",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 23,
          zone_type: "puzzles",
          question_text: "ما هو العدد التالي في المتتالية: 2, 4, 8, 16, ...؟",
          option_a: "24",
          option_b: "32",
          option_c: "30",
          option_d: "28",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 24,
          zone_type: "puzzles",
          question_text: "إذا كان لديك 3 تفاحات وأخذت تفاحة واحدة، كم تفاحة تبقى؟",
          option_a: "1",
          option_b: "2",
          option_c: "3",
          option_d: "0",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 25,
          zone_type: "puzzles",
          question_text: "ما هو العدد الذي إذا قسمته على 3 كان الباقي 2؟",
          option_a: "5",
          option_b: "8",
          option_c: "11",
          option_d: "14",
          correct_answer: "B",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // Geography Questions
        {
          id: 26,
          zone_type: "geography",
          question_text: "أين يقع جبل إفرست؟",
          option_a: "باكستان",
          option_b: "الهند",
          option_c: "نيبال والتبت",
          option_d: "أفغانستان",
          correct_answer: "C",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 27,
          zone_type: "geography",
          question_text: "ما هي أكبر قارة في العالم؟",
          option_a: "أفريقيا",
          option_b: "آسيا",
          option_c: "أمريكا الشمالية",
          option_d: "أوروبا",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 28,
          zone_type: "geography",
          question_text: "ما هو أطول نهر في العالم؟",
          option_a: "النيل",
          option_b: "الأمازون",
          option_c: "المسيسيبي",
          option_d: "اليانغتسي",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 29,
          zone_type: "geography",
          question_text: "ما هي عاصمة اليابان؟",
          option_a: "أوساكا",
          option_b: "كيوتو",
          option_c: "طوكيو",
          option_d: "يوكوهاما",
          correct_answer: "C",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 30,
          zone_type: "geography",
          question_text: "ما هو أكبر محيط في العالم؟",
          option_a: "الأطلسي",
          option_b: "الهندي",
          option_c: "الهادئ",
          option_d: "المتجمد الشمالي",
          correct_answer: "C",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // Religion Questions
        {
          id: 31,
          zone_type: "religion",
          question_text: "كم عدد سور القرآن الكريم؟",
          option_a: "113",
          option_b: "114",
          option_c: "115",
          option_d: "116",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 32,
          zone_type: "religion",
          question_text: "ما هي أول سورة نزلت في القرآن؟",
          option_a: "الفاتحة",
          option_b: "العلق",
          option_c: "العلق",
          option_d: "العلق",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 33,
          zone_type: "religion",
          question_text: "كم عدد ركعات صلاة الظهر؟",
          option_a: "2",
          option_b: "3",
          option_c: "4",
          option_d: "5",
          correct_answer: "C",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 34,
          zone_type: "religion",
          question_text: "ما هو أول مسجد بني في الإسلام؟",
          option_a: "مسجد قباء",
          option_b: "المسجد النبوي",
          option_c: "مسجد القبلتين",
          option_d: "مسجد قباء",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 35,
          zone_type: "religion",
          question_text: "كم عدد أركان الإسلام؟",
          option_a: "4",
          option_b: "5",
          option_c: "6",
          option_d: "7",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // Arabic Language Questions
        {
          id: 36,
          zone_type: "arabic_language",
          question_text: "كم عدد حروف الهجاء العربية؟",
          option_a: "27",
          option_b: "28",
          option_c: "29",
          option_d: "30",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 37,
          zone_type: "arabic_language",
          question_text: "ما هو أول حرف في الأبجدية العربية؟",
          option_a: "أ",
          option_b: "ب",
          option_c: "ت",
          option_d: "ث",
          correct_answer: "A",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 38,
          zone_type: "arabic_language",
          question_text: "كم عدد أنواع الفعل في اللغة العربية؟",
          option_a: "2",
          option_b: "3",
          option_c: "4",
          option_d: "5",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 39,
          zone_type: "arabic_language",
          question_text: "ما هو جمع كلمة \"كتاب\"؟",
          option_a: "كتب",
          option_b: "كتابات",
          option_c: "كتابون",
          option_d: "كتابين",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 40,
          zone_type: "arabic_language",
          question_text: "ما هو الماضي من الفعل \"يكتب\"؟",
          option_a: "كتب",
          option_b: "يكتب",
          option_c: "اكتب",
          option_d: "مكتوب",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // Technology Questions
        {
          id: 41,
          zone_type: "technology",
          question_text: "من هو مؤسس شركة مايكروسوفت؟",
          option_a: "ستيف جوبز",
          option_b: "بيل غيتس",
          option_c: "مارك زوكربيرغ",
          option_d: "ايلون مسك",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 42,
          zone_type: "technology",
          question_text: "ما هو أول متصفح إنترنت في التاريخ؟",
          option_a: "إنترنت إكسبلورر",
          option_b: "نيتسكيب",
          option_c: "موزاييك",
          option_d: "فايرفوكس",
          correct_answer: "C",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 43,
          zone_type: "technology",
          question_text: "ما هو نظام التشغيل الأكثر استخداماً في العالم؟",
          option_a: "ويندوز",
          option_b: "ماك",
          option_c: "لينكس",
          option_d: "أندرويد",
          correct_answer: "A",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 44,
          zone_type: "technology",
          question_text: "ما هو اسم أول كمبيوتر شخصي؟",
          option_a: "أبل 1",
          option_b: "IBM PC",
          option_c: "Commodore 64",
          option_d: "أتاري",
          correct_answer: "A",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 45,
          zone_type: "technology",
          question_text: "ما هو البروتوكول المستخدم في الإنترنت؟",
          option_a: "HTTP",
          option_b: "TCP/IP",
          option_c: "FTP",
          option_d: "SMTP",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // General Info Questions
        {
          id: 46,
          zone_type: "general_info",
          question_text: "ما هي عاصمة أستراليا؟",
          option_a: "سيدني",
          option_b: "ملبورن",
          option_c: "كانبرا",
          option_d: "بريسبان",
          correct_answer: "C",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 47,
          zone_type: "general_info",
          question_text: "ما هو أكبر محيط في العالم؟",
          option_a: "الأطلسي",
          option_b: "الهندي",
          option_c: "الهادئ",
          option_d: "المتجمد الشمالي",
          correct_answer: "C",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 48,
          zone_type: "general_info",
          question_text: "كم عدد أيام السنة الكبيسة؟",
          option_a: "364",
          option_b: "365",
          option_c: "366",
          option_d: "367",
          correct_answer: "C",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 49,
          zone_type: "general_info",
          question_text: "ما هو أسرع حيوان بري في العالم؟",
          option_a: "الفهد",
          option_b: "الأسد",
          option_c: "النمر",
          option_d: "الغزال",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 50,
          zone_type: "general_info",
          question_text: "ما هو أكبر حيوان في العالم؟",
          option_a: "الفيل الأفريقي",
          option_b: "الحوت الأزرق",
          option_c: "الزرافة",
          option_d: "الديناصور",
          correct_answer: "B",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        
        // IQ Test Questions (10 questions)
        {
          id: 51,
          zone_type: "iq_test",
          question_text: "ما هو العدد المفقود في المتتالية: 2, 6, 12, 20, 30, ?",
          option_a: "40",
          option_b: "42",
          option_c: "44",
          option_d: "46",
          correct_answer: "B",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 52,
          zone_type: "iq_test",
          question_text: "إذا كان A=1, B=2, C=3, فما هو مجموع كلمة \"CAT\"؟",
          option_a: "6",
          option_b: "8",
          option_c: "10",
          option_d: "12",
          correct_answer: "A",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 53,
          zone_type: "iq_test",
          question_text: "ما هو الشكل التالي في النمط: مربع، دائرة، مثلث، مربع، دائرة، ؟",
          option_a: "مربع",
          option_b: "دائرة",
          option_c: "مثلث",
          option_d: "مستطيل",
          correct_answer: "C",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 54,
          zone_type: "iq_test",
          question_text: "إذا كان 3 أشخاص يحتاجون 6 ساعات لبناء جدار، فكم ساعة يحتاج 6 أشخاص؟",
          option_a: "2 ساعة",
          option_b: "3 ساعة",
          option_c: "4 ساعة",
          option_d: "6 ساعة",
          correct_answer: "B",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 55,
          zone_type: "iq_test",
          question_text: "ما هو العدد الذي إذا ضربته في نفسه وأضفت إليه 5 يصبح 30؟",
          option_a: "4",
          option_b: "5",
          option_c: "6",
          option_d: "7",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 56,
          zone_type: "iq_test",
          question_text: "إذا كان لديك 12 كرة، 3 حمراء، 4 زرقاء، 5 خضراء، ما احتمال سحب كرة حمراء؟",
          option_a: "1/3",
          option_b: "1/4",
          option_c: "1/5",
          option_d: "1/6",
          correct_answer: "B",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 57,
          zone_type: "iq_test",
          question_text: "ما هو العدد التالي: 1, 3, 6, 10, 15, ؟",
          option_a: "20",
          option_b: "21",
          option_c: "22",
          option_d: "25",
          correct_answer: "B",
          difficulty_level: "medium",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 58,
          zone_type: "iq_test",
          question_text: "إذا كان عمر أحمد ضعف عمر علي، وعمر علي 12 سنة، فكم عمر أحمد؟",
          option_a: "24 سنة",
          option_b: "18 سنة",
          option_c: "20 سنة",
          option_d: "22 سنة",
          correct_answer: "A",
          difficulty_level: "easy",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 59,
          zone_type: "iq_test",
          question_text: "ما هو العدد الذي إذا قسمته على 4 كان الباقي 3؟",
          option_a: "7",
          option_b: "11",
          option_c: "15",
          option_d: "19",
          correct_answer: "C",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        },
        {
          id: 60,
          zone_type: "iq_test",
          question_text: "إذا كان 5 عمال يحتاجون 8 أيام لبناء منزل، فكم يوم يحتاج 10 عمال؟",
          option_a: "4 أيام",
          option_b: "6 أيام",
          option_c: "8 أيام",
          option_d: "10 أيام",
          correct_answer: "A",
          difficulty_level: "hard",
          generated_date: "2024-01-01",
          is_used: false
        }
      ];

      // Find a question for the selected zone
      const zoneQuestions = localQuestions.filter(q => q.zone_type === zone);
      if (zoneQuestions.length > 0) {
        const randomIndex = Math.floor(Math.random() * zoneQuestions.length);
        const question = zoneQuestions[randomIndex];
        setCurrentQuestion(question);
        setShowQuestionModal(true);
        playClickSound();
      } else {
        // Fallback to hardcoded questions if no zone-specific question found
        const fallbackQuestion = getFallbackQuestion(zone);
        setCurrentQuestion(fallbackQuestion);
        setShowQuestionModal(true);
        playClickSound();
      }
    } catch (error) {
      console.error('Failed to get question:', error);
      // Fallback to hardcoded questions if API fails
      const fallbackQuestion = getFallbackQuestion(zone);
      setCurrentQuestion(fallbackQuestion);
      setShowQuestionModal(true);
      playClickSound();
    }
  };

  // Fallback questions for when Google Sheets is not accessible
  const getFallbackQuestion = (zone: ZoneType): Question => {
    const fallbackQuestions = {
      sports: {
        question_text: "من فاز بكأس العالم 2022؟",
        option_a: "البرازيل",
        option_b: "الأرجنتين", 
        option_c: "فرنسا",
        option_d: "إسبانيا",
        correct_answer: "B",
        difficulty_level: "easy"
      },
      science: {
        question_text: "ما هي السرعة التقريبية للضوء؟",
        option_a: "300,000 كم/ث",
        option_b: "150,000 كم/ث", 
        option_c: "450,000 كم/ث",
        option_d: "200,000 كم/ث",
        correct_answer: "A",
        difficulty_level: "medium"
      },
      history: {
        question_text: "من هو القائد الذي فتح الأندلس؟",
        option_a: "عقبة بن نافع",
        option_b: "طارق بن زياد",
        option_c: "موسى بن نصير",
        option_d: "عمرو بن العاص",
        correct_answer: "B",
        difficulty_level: "medium"
      },
      arts: {
        question_text: "من كتب رواية \"مدن الملح\"؟",
        option_a: "عبد الرحمن منيف",
        option_b: "نجيب محفوظ",
        option_c: "غسان كنفاني",
        option_d: "طه حسين",
        correct_answer: "A",
        difficulty_level: "medium"
      },
      puzzles: {
        question_text: "ما هو العدد الذي إذا ضربته بنفسه وأضفت 5 يصبح 30؟",
        option_a: "5",
        option_b: "6", 
        option_c: "4",
        option_d: "7",
        correct_answer: "A",
        difficulty_level: "medium"
      },
      general_info: {
        question_text: "ما هي عاصمة أستراليا؟",
        option_a: "سيدني",
        option_b: "ملبورن",
        option_c: "كانبرا",
        option_d: "بريسبان",
        correct_answer: "C",
        difficulty_level: "medium"
      },
      geography: {
        question_text: "أين يقع جبل إفرست؟",
        option_a: "باكستان",
        option_b: "الهند",
        option_c: "نيبال والتبت",
        option_d: "أفغانستان",
        correct_answer: "C",
        difficulty_level: "medium"
      },
      religion: {
        question_text: "كم عدد سور القرآن الكريم؟",
        option_a: "113",
        option_b: "114",
        option_c: "115",
        option_d: "116",
        correct_answer: "B",
        difficulty_level: "easy"
      },
      arabic_language: {
        question_text: "كم عدد حروف الهجاء العربية؟",
        option_a: "27",
        option_b: "28",
        option_c: "29",
        option_d: "30",
        correct_answer: "B",
        difficulty_level: "easy"
      },
      technology: {
        question_text: "من هو مؤسس شركة مايكروسوفت؟",
        option_a: "ستيف جوبز",
        option_b: "بيل غيتس",
        option_c: "مارك زوكربيرغ",
        option_d: "ايلون مسك",
        correct_answer: "B",
        difficulty_level: "easy"
      }
    };

    const fallback = fallbackQuestions[zone] || fallbackQuestions.general_info;
    
    return {
      id: Math.floor(Math.random() * 10000),
      zone_type: zone,
      question_text: fallback.question_text,
      option_a: fallback.option_a,
      option_b: fallback.option_b,
      option_c: fallback.option_c,
      option_d: fallback.option_d,
      correct_answer: fallback.correct_answer,
      difficulty_level: fallback.difficulty_level,
      generated_date: new Date().toISOString().split('T')[0],
      is_used: false,
    };
  };

  // Helper function to unlock a new zone strategically
  const unlockNewZone = () => {
    const availableZones = ALL_ZONES.filter(z => !progress.unlockedZones.includes(z));
    if (availableZones.length > 0) {
      // Prioritize zones that are more popular/accessible
      const priorityZones = ['science', 'history', 'geography', 'technology'];
      const preferredZones = availableZones.filter(z => priorityZones.includes(z));
      const zoneToUnlock = preferredZones.length > 0 
        ? preferredZones[Math.floor(Math.random() * preferredZones.length)]
        : availableZones[Math.floor(Math.random() * availableZones.length)];
      
      unlockZone(zoneToUnlock);
      setNewZoneUnlocked(zoneToUnlock);
      // Clear notification after 3 seconds
      setTimeout(() => setNewZoneUnlocked(null), 3000);
    }
  };

  const handleAnswer = async (selectedAnswer: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQuestion) return;

    setIsAnswering(true);

    // Process answer locally
    handleAnswerLocally(selectedAnswer);
  };

  // Handle answer locally when API fails
  const handleAnswerLocally = (selectedAnswer: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQuestion) return;

    const isCorrect = selectedAnswer === currentQuestion.correct_answer;
    
    if (isCorrect) {
      playSuccessSound();
      addScore(100); // 100 points per correct answer
      
      // Unlock current zone if not already unlocked
      if (!progress.unlockedZones.includes(currentQuestion.zone_type)) {
        unlockZone(currentQuestion.zone_type);
      }
      
      // Unlock a new zone every 3 correct answers
      const correctAnswersInSession = progress.currentScore / 100 + 1; // +1 for current answer
      if (correctAnswersInSession % 3 === 0) {
        unlockNewZone();
      }
      
      // Show success message
      setTimeout(() => {
        alert('🎉 إجابة صحيحة! +100 نقطة');
      }, 500);
    } else {
      playErrorSound();
      // Show error message
      setTimeout(() => {
        alert(`❌ إجابة خاطئة! الإجابة الصحيحة هي: ${currentQuestion.correct_answer}`);
      }, 500);
    }

    markQuestionCompleted(currentQuestion.id);
    
    // Auto-close modal after showing result
    setTimeout(() => {
      setShowQuestionModal(false);
      setCurrentQuestion(null);
      setIsAnswering(false);
    }, 2000);
  };

  const handleStartGame = () => {
    startNewGame();
    // Unlock sports zone to start (since it's the most common)
    unlockZone('sports');
    setNewZoneUnlocked('sports');
    // Clear notification after 3 seconds
    setTimeout(() => setNewZoneUnlocked(null), 3000);
    playClickSound();
    
    // Show welcome message
    setTimeout(() => {
      alert('🎮 مرحباً بك في السباق المعرفي!\n\n🏃‍♂️ ابدأ بمنطقة الرياضة\n✅ أجب على 3 أسئلة صحيحة لفتح منطقة جديدة\n🧠 أكمل جميع المناطق لفتح اختبار الذكاء\n🎯 استمتع باللعب!');
    }, 1000);
  };

  const handleRestart = () => {
    resetGame();
    setBotProgress({ zones: 0, score: 0 });
    setShowResultModal(false);
    setShowIQTestModal(false);
    setShowIQTestResultModal(false);
    setCurrentQuestion(null);
    setShowQuestionModal(false);
    setIqTestScore({ score: 0, total: 0 });
    playClickSound();
  };

  const getZoneName = (zone: string) => {
    switch (zone) {
      case 'science':
        return 'العلوم';
      case 'history':
        return 'التاريخ';
      case 'sports':
        return 'الرياضة';
      case 'arts':
        return 'الفنون';
      case 'puzzles':
        return 'الألغاز';
      case 'general_info':
        return 'معلومات عامة';
      case 'geography':
        return 'الجغرافيا';
      case 'religion':
        return 'الدين';
      case 'arabic_language':
        return 'اللغة العربية';
      case 'technology':
        return 'التكنولوجيا';
      case 'iq_test':
        return 'اختبار الذكاء';
      default:
        return zone;
    }
  };

  if (gameLoading) {
    return <LoadingSpinner message="جاري تحضير اللعبة..." />;
  }

  // Welcome screen
  if (progress.unlockedZones.length === 0) {
    return (
      <div className="min-h-screen academy-bg bg-academy-pattern flex items-center justify-center p-4 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-32 h-32 bg-gold-400 rounded-full animate-float"></div>
          <div className="absolute bottom-32 left-32 w-24 h-24 bg-crimson-400 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gold-300 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
        </div>
        
        <div className="text-center max-w-md relative z-10">
          <div className="text-8xl mb-6 animate-bounce-slow academy-glow-animation">🧠</div>
          <h1 className="text-5xl font-bold text-gold-400 mb-4 academy-text-shadow font-academic">
            السباق المعرفي
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-gold-400 to-crimson-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-academy-100 mb-8 leading-relaxed">
            تحدى الذكاء الاصطناعي في سباق مثير عبر مناطق المعرفة المختلفة! 
            أجب على الأسئلة لفتح المناطق واجمع مفاتيح المعرفة الذهبية.
          </p>
          
          <button
            onClick={handleStartGame}
            className="academy-button-gold flex items-center justify-center gap-3 mx-auto px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 academy-glow"
          >
            <Play className="w-6 h-6" />
            <span className="font-bold text-lg">ابدأ السباق</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen academy-bg bg-academy-pattern p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-20 h-20 bg-gold-400 rounded-full animate-float"></div>
        <div className="absolute bottom-20 left-20 w-16 h-16 bg-crimson-400 rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/3 left-1/3 w-12 h-12 bg-gold-300 rounded-full animate-float" style={{animationDelay: '6s'}}></div>
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gold-400 mb-2 academy-text-shadow font-academic">السباق المعرفي</h1>
          <div className="w-24 h-0.5 bg-gradient-to-r from-gold-400 to-crimson-500 mx-auto mb-3 rounded-full"></div>
          <p className="text-academy-100">تنافس مع الذكاء الاصطناعي واجمع مفاتيح المعرفة!</p>
        </div>

        {/* New Zone Notification */}
        {newZoneUnlocked && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
            <div className="academy-gold-gradient text-academy-900 px-6 py-3 rounded-full shadow-lg animate-bounce academy-glow">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                <span className="font-bold">تم فتح منطقة جديدة: {getZoneName(newZoneUnlocked)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Score and Progress */}
        <div className="flex justify-between items-center mb-6 academy-card rounded-2xl p-6 shadow-xl academy-border-glow">
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-gold-400 academy-text-shadow">{progress.currentScore}</div>
              <div className="text-sm text-academy-200">النقاط</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-crimson-400 academy-text-shadow">{progress.unlockedZones.length}</div>
              <div className="text-sm text-academy-200">المناطق المفتوحة</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gold-300 academy-text-shadow">
                {Math.max(1, 3 - ((progress.currentScore / 100) % 3))}
              </div>
              <div className="text-sm text-academy-200">إجابات للفتح التالي</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-academy-100">الذكاء الاصطناعي</div>
              <div className="text-sm text-academy-200">{botProgress.score}</div>
            </div>
          </div>
          
          <button
            onClick={handleRestart}
            className="academy-button flex items-center gap-2 px-4 py-2 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>إعادة تشغيل</span>
          </button>
        </div>

        {/* Progress Bar */}
        <ProgressBar
          playerScore={progress.currentScore}
          botScore={botProgress.score}
          playerZones={progress.unlockedZones.length}
          botZones={botProgress.zones}
          maxZones={ALL_ZONES.length}
        />

        {/* Game Map */}
        <div className="mb-6">
          <GameMap
            unlockedZones={progress.unlockedZones}
            onZoneClick={handleZoneClick}
          />
        </div>

        {/* Restart Button */}
        <div className="text-center">
          <button
            onClick={handleRestart}
            className="academy-button flex items-center justify-center gap-2 mx-auto px-6 py-3 rounded-xl transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
            بداية جديدة
          </button>
        </div>

        {/* Question Modal */}
        {currentQuestion && (
          <QuestionModal
            question={currentQuestion}
            isOpen={showQuestionModal}
            onClose={() => {
              setShowQuestionModal(false);
              setCurrentQuestion(null);
              setIsAnswering(false);
            }}
            onAnswer={handleAnswer}
            isLoading={isAnswering}
          />
        )}

        {/* Result Modal */}
        <ResultModal
          isOpen={showResultModal}
          onClose={() => setShowResultModal(false)}
          onRestart={handleRestart}
          playerScore={progress.currentScore}
          botScore={botProgress.score}
          completedZones={progress.unlockedZones.length}
          totalZones={ALL_ZONES.length}
          gameTime={progress.gameStartTime ? Date.now() - progress.gameStartTime : undefined}
        />

        {/* IQ Test Modal */}
        <IQTestModal
          isOpen={showIQTestModal}
          onClose={() => setShowIQTestModal(false)}
          onComplete={(score, total) => {
            setIqTestScore({ score, total });
            setShowIQTestModal(false);
            setShowIQTestResultModal(true);
          }}
        />

        {/* IQ Test Result Modal */}
        <IQTestResultModal
          isOpen={showIQTestResultModal}
          onClose={() => setShowIQTestResultModal(false)}
          onRestart={handleRestart}
          score={iqTestScore.score}
          totalQuestions={iqTestScore.total}
          gameScore={progress.currentScore}
          botScore={botProgress.score}
        />
      </div>
    </div>
  );
}
