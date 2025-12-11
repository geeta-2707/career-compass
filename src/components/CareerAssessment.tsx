import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  Code, 
  Palette, 
  TrendingUp, 
  Lightbulb, 
  Users,
  Rocket,
  ChevronRight,
  RotateCcw
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const questions = [
  {
    question: "When faced with a problem, you prefer to...",
    options: [
      { text: "Break it down logically and code a solution", domain: "software" },
      { text: "Sketch ideas and create visual concepts", domain: "design" },
      { text: "Analyze data and find patterns", domain: "research" },
      { text: "Lead a team to solve it together", domain: "management" },
    ]
  },
  {
    question: "Your ideal weekend project would be...",
    options: [
      { text: "Building an app or website", domain: "software" },
      { text: "Designing a brand or UI mockup", domain: "design" },
      { text: "Starting a small business venture", domain: "entrepreneurship" },
      { text: "Working on a mechanical/electrical project", domain: "core" },
    ]
  },
  {
    question: "In a group project, you naturally become the...",
    options: [
      { text: "Technical expert who builds things", domain: "software" },
      { text: "Creative mind behind the presentation", domain: "design" },
      { text: "Leader who organizes and delegates", domain: "management" },
      { text: "Researcher who gathers insights", domain: "research" },
    ]
  },
  {
    question: "What excites you the most?",
    options: [
      { text: "Creating something from scratch", domain: "entrepreneurship" },
      { text: "Solving complex technical problems", domain: "core" },
      { text: "Making things look beautiful", domain: "design" },
      { text: "Understanding how systems work", domain: "software" },
    ]
  },
  {
    question: "Your dream work environment is...",
    options: [
      { text: "A tech startup with cutting-edge tools", domain: "software" },
      { text: "A creative studio with design freedom", domain: "design" },
      { text: "A research lab exploring new ideas", domain: "research" },
      { text: "Your own company that you built", domain: "entrepreneurship" },
    ]
  }
];

const domainResults = {
  software: {
    title: "Software Development",
    icon: Code,
    color: "from-blue-500 to-cyan-500",
    description: "You have a natural aptitude for logical thinking and problem-solving through code!"
  },
  design: {
    title: "Design & Creative",
    icon: Palette,
    color: "from-pink-500 to-purple-500",
    description: "Your creative eye and aesthetic sense make you perfect for design roles!"
  },
  management: {
    title: "Management & Leadership",
    icon: Users,
    color: "from-amber-500 to-orange-500",
    description: "You're a natural leader with excellent organizational skills!"
  },
  research: {
    title: "Research & Analytics",
    icon: Lightbulb,
    color: "from-green-500 to-emerald-500",
    description: "Your curiosity and analytical mind are perfect for research!"
  },
  entrepreneurship: {
    title: "Entrepreneurship",
    icon: Rocket,
    color: "from-red-500 to-pink-500",
    description: "You have the drive and vision to build your own ventures!"
  },
  core: {
    title: "Core Engineering",
    icon: TrendingUp,
    color: "from-violet-500 to-indigo-500",
    description: "Your technical foundation and problem-solving skills are exceptional!"
  }
};

interface CareerAssessmentProps {
  trigger?: React.ReactNode;
}

const CareerAssessment = ({ trigger }: CareerAssessmentProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (domain: string) => {
    const newAnswers = [...answers, domain];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const calculateResults = () => {
    const counts: Record<string, number> = {};
    answers.forEach(domain => {
      counts[domain] = (counts[domain] || 0) + 1;
    });
    
    // Sort by count and get top matches (only domains they actually chose)
    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([domain, count]) => ({
        ...domainResults[domain as keyof typeof domainResults],
        domain,
        percentage: Math.round((count / answers.length) * 100)
      }));
    
    return sorted;
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  const handleExplore = () => {
    setIsOpen(false);
    const results = calculateResults();
    const matchedDomains = results.map(r => r.domain).join(',');
    navigate(`/career-discovery?matched=${matchedDomains}`);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) resetQuiz();
    }}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="gap-2">
            <Sparkles className="w-4 h-4" />
            Take Career Quiz
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden bg-background/95 backdrop-blur-xl border-primary/20">
        <div className="relative">
          {/* Progress bar */}
          {!showResult && (
            <div className="h-1 bg-muted">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary to-accent"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          )}

          <div className="p-6">
            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Question counter */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      Question {currentQuestion + 1} of {questions.length}
                    </span>
                  </div>

                  {/* Question */}
                  <h3 className="text-xl font-display font-semibold mb-6 text-foreground">
                    {questions[currentQuestion].question}
                  </h3>

                  {/* Options */}
                  <div className="space-y-3">
                    {questions[currentQuestion].options.map((option, index) => (
                      <motion.button
                        key={index}
                        onClick={() => handleAnswer(option.domain)}
                        className="w-full p-4 text-left rounded-xl border border-border/50 bg-card/50 hover:bg-primary/10 hover:border-primary/50 transition-all duration-200 group"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-foreground/90 group-hover:text-foreground">
                            {option.text}
                          </span>
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, type: "spring" }}
                >
                  {/* Results */}
                  {(() => {
                    const results = calculateResults();
                    const topResult = results[0];
                    const TopIcon = topResult.icon;
                    return (
                      <>
                        <div className="text-center mb-6">
                          <motion.div
                            className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${topResult.color} flex items-center justify-center`}
                            initial={{ rotate: -180, scale: 0 }}
                            animate={{ rotate: 0, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                          >
                            <TopIcon className="w-8 h-8 text-white" />
                          </motion.div>
                          <p className="text-xs text-muted-foreground mb-1">Your top match</p>
                          <h3 className="text-xl font-display font-bold text-foreground">
                            {topResult.title}
                          </h3>
                          <span className="text-primary font-semibold">{topResult.percentage}% match</span>
                        </div>

                        {/* All matched careers */}
                        <motion.div 
                          className="space-y-2 mb-6"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <p className="text-xs text-muted-foreground text-center mb-3">Your career matches</p>
                          {results.map((result, index) => {
                            const ResultIcon = result.icon;
                            return (
                              <motion.div
                                key={result.domain}
                                className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border/30"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                              >
                                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${result.color} flex items-center justify-center shrink-0`}>
                                  <ResultIcon className="w-4 h-4 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-foreground truncate">{result.title}</p>
                                </div>
                                <div className="text-right shrink-0">
                                  <span className="text-sm font-semibold text-primary">{result.percentage}%</span>
                                </div>
                              </motion.div>
                            );
                          })}
                        </motion.div>

                        <motion.div 
                          className="flex gap-3 justify-center"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 }}
                        >
                          <Button variant="outline" onClick={resetQuiz} className="gap-2">
                            <RotateCcw className="w-4 h-4" />
                            Retake
                          </Button>
                          <Button variant="glow" onClick={handleExplore} className="gap-2">
                            Explore Careers
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </motion.div>
                      </>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CareerAssessment;
