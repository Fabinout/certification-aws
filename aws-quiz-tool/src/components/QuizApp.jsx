import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { Progress } from '@/components/ui/progress.jsx';
import { CheckCircle, XCircle, RotateCcw, Play } from 'lucide-react';
import { getDomains, getQuestionsByDomain, getAllQuestions } from '../data/quizData.js';

const QuizApp = () => {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);

  const domains = getDomains();

  const startQuiz = (domain) => {
    const domainQuestions = domain === 'Tous les domaines' 
      ? getAllQuestions() 
      : getQuestionsByDomain(domain);
    
    setSelectedDomain(domain);
    setQuestions(domainQuestions);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
    setUserAnswers([]);
  };

  const handleAnswerSelect = (answerIndex) => {
    if (showExplanation) return;
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    const newUserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect
    };

    setUserAnswers([...userAnswers, newUserAnswer]);

    if (isCorrect) {
      setScore(score + 1);
    }

    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const showAnswer = () => {
    setShowExplanation(true);
  };

  const resetQuiz = () => {
    setSelectedDomain(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
    setUserAnswers([]);
  };

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadgeVariant = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'default';
    if (percentage >= 60) return 'secondary';
    return 'destructive';
  };

  if (!selectedDomain) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="mb-6">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-blue-600">
              AWS Developer Associate Quiz Tool
            </CardTitle>
            <CardDescription className="text-lg">
              Testez vos connaissances pour la certification DVA-C02
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {domains.map((domain) => (
            <Card key={domain} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-lg">{domain}</CardTitle>
                <CardDescription>
                  {getQuestionsByDomain(domain).length} questions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => startQuiz(domain)} 
                  className="w-full"
                  variant="outline"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Commencer le quiz
                </Button>
              </CardContent>
            </Card>
          ))}
          
          <Card className="hover:shadow-lg transition-shadow cursor-pointer md:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Tous les domaines</CardTitle>
              <CardDescription>
                {getAllQuestions().length} questions (Quiz complet)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => startQuiz('Tous les domaines')} 
                className="w-full"
              >
                <Play className="w-4 h-4 mr-2" />
                Quiz complet
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (quizCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Quiz terminé!</CardTitle>
            <CardDescription>Voici vos résultats</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="text-6xl font-bold">
              <span className={getScoreColor()}>{score}</span>
              <span className="text-gray-400">/{questions.length}</span>
            </div>
            
            <Badge variant={getScoreBadgeVariant()} className="text-lg px-4 py-2">
              {percentage}% de réussite
            </Badge>

            <div className="space-y-2">
              {percentage >= 80 && (
                <p className="text-green-600 font-semibold">Excellent! Vous êtes bien préparé pour l'examen.</p>
              )}
              {percentage >= 60 && percentage < 80 && (
                <p className="text-yellow-600 font-semibold">Bien! Continuez à réviser les domaines faibles.</p>
              )}
              {percentage < 60 && (
                <p className="text-red-600 font-semibold">Il faut encore travailler. Révisez les concepts de base.</p>
              )}
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => startQuiz(selectedDomain)} variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                Refaire le quiz
              </Button>
              <Button onClick={resetQuiz}>
                Choisir un autre domaine
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <Badge variant="outline">{selectedDomain}</Badge>
          <span className="text-sm text-gray-600">
            Question {currentQuestionIndex + 1} sur {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {currentQuestion.options.map((option, index) => {
              let buttonVariant = "outline";
              let buttonClass = "";

              if (showExplanation) {
                if (index === currentQuestion.correctAnswer) {
                  buttonVariant = "default";
                  buttonClass = "bg-green-100 border-green-500 text-green-700 hover:bg-green-100";
                } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                  buttonVariant = "destructive";
                  buttonClass = "bg-red-100 border-red-500 text-red-700 hover:bg-red-100";
                }
              } else if (selectedAnswer === index) {
                buttonVariant = "default";
              }

              return (
                <Button
                  key={index}
                  variant={buttonVariant}
                  className={`w-full text-left justify-start h-auto p-4 ${buttonClass}`}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showExplanation}
                >
                  <span className="mr-3 font-semibold">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                  {showExplanation && index === currentQuestion.correctAnswer && (
                    <CheckCircle className="w-5 h-5 ml-auto text-green-600" />
                  )}
                  {showExplanation && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                    <XCircle className="w-5 h-5 ml-auto text-red-600" />
                  )}
                </Button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Explication:</h4>
              <p className="text-blue-700">{currentQuestion.explanation}</p>
            </div>
          )}

          <div className="flex gap-4 pt-4">
            {!showExplanation && selectedAnswer !== null && (
              <Button onClick={showAnswer} variant="outline">
                Voir la réponse
              </Button>
            )}
            
            {showExplanation && (
              <Button onClick={handleNextQuestion} className="ml-auto">
                {currentQuestionIndex + 1 < questions.length ? 'Question suivante' : 'Terminer le quiz'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuizApp;

