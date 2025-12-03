import { useState } from 'react'
import { FileQuestion, CheckCircle, XCircle, Lightbulb } from 'lucide-react'
import { getRandomProblems, quizResultsStorage } from '../data/problems'
import { curriculum } from '../data/curriculum'

export default function ProblemSolvingPage() {
    const [selectedGrade, setSelectedGrade] = useState('')
    const [selectedDifficulty, setSelectedDifficulty] = useState('')
    const [quiz, setQuiz] = useState(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    const [showExplanation, setShowExplanation] = useState(false)
    const [results, setResults] = useState([])

    const startQuiz = () => {
        let topicId = null
        if (selectedGrade && curriculum[selectedGrade]) {
            const allTopics = curriculum[selectedGrade].chapters.flatMap(ch => ch.topics)
            if (allTopics.length > 0) {
                topicId = allTopics[0].id
            }
        }

        const problems = getRandomProblems(10, topicId, selectedDifficulty || null)
        if (problems.length === 0) {
            alert('선택한 조건에 맞는 문제가 없습니다. 다른 조건을 선택해주세요.')
            return
        }
        setQuiz(problems)
        setCurrentIndex(0)
        setResults([])
        setSelectedAnswer(null)
        setShowExplanation(false)
    }

    const handleAnswer = (answerIndex) => {
        setSelectedAnswer(answerIndex)
    }

    const submitAnswer = () => {
        if (selectedAnswer === null) {
            alert('답을 선택해주세요')
            return
        }

        const problem = quiz[currentIndex]
        const isCorrect = selectedAnswer === problem.answer

        setResults([...results, { problemId: problem.id, isCorrect }])
        setShowExplanation(true)

        // Save result
        quizResultsStorage.add({
            topicId: problem.topicId,
            difficulty: problem.difficulty,
            isCorrect
        })
    }

    const nextQuestion = () => {
        if (currentIndex < quiz.length - 1) {
            setCurrentIndex(currentIndex + 1)
            setSelectedAnswer(null)
            setShowExplanation(false)
        } else {
            // Quiz finished
            const score = results.filter(r => r.isCorrect).length
            alert(`퀴즈 완료! 점수: ${score}/${results.length}`)
            setQuiz(null)
        }
    }

    if (!quiz) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                        문제풀이
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400">
                        학년과 난이도를 선택하여 문제를 풀어보세요
                    </p>
                </div>

                <div className="card max-w-2xl mx-auto">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                학년 선택
                            </label>
                            <select
                                value={selectedGrade}
                                onChange={(e) => setSelectedGrade(e.target.value)}
                                className="input-field"
                            >
                                <option value="">전체 학년</option>
                                {Object.entries(curriculum).map(([key, grade]) => (
                                    <option key={key} value={key}>{grade.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                난이도 선택
                            </label>
                            <div className="grid grid-cols-3 gap-3">
                                {['하', '중', '상'].map((diff) => (
                                    <button
                                        key={diff}
                                        onClick={() => setSelectedDifficulty(diff)}
                                        className={`py-3 rounded-lg font-medium transition-all ${selectedDifficulty === diff
                                                ? 'bg-primary-500 text-white shadow-md'
                                                : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                                            }`}
                                    >
                                        {diff}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={startQuiz}
                            className="btn-primary w-full text-lg"
                        >
                            <FileQuestion className="w-5 h-5 inline mr-2" />
                            문제 풀기 시작
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    const problem = quiz[currentIndex]
    const isCorrect = selectedAnswer === problem.answer

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                        문제 {currentIndex + 1} / {quiz.length}
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400">
                        난이도: <span className="font-medium">{problem.difficulty}</span>
                    </p>
                </div>
                <div className="text-sm text-slate-500">
                    정답: {results.filter(r => r.isCorrect).length} / {results.length}
                </div>
            </div>

            <div className="card max-w-3xl mx-auto">
                <div className="mb-6">
                    <h2 className="text-xl font-medium text-slate-900 dark:text-white whitespace-pre-wrap">
                        {problem.question}
                    </h2>
                </div>

                <div className="space-y-3 mb-6">
                    {problem.options.map((option, index) => {
                        let bgClass = 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                        let borderClass = 'border-transparent'

                        if (showExplanation) {
                            if (index === problem.answer) {
                                bgClass = 'bg-green-100 dark:bg-green-900/30 border-green-500'
                                borderClass = 'border-green-500'
                            } else if (index === selectedAnswer && !isCorrect) {
                                bgClass = 'bg-red-100 dark:bg-red-900/30 border-red-500'
                                borderClass = 'border-red-500'
                            }
                        } else if (selectedAnswer === index) {
                            bgClass = 'bg-primary-100 dark:bg-primary-900/30'
                            borderClass = 'border-primary-500'
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => !showExplanation && handleAnswer(index)}
                                disabled={showExplanation}
                                className={`w-full text-left p-4 rounded-lg border-2 ${borderClass} ${bgClass} transition-all ${!showExplanation && 'hover:scale-102'}`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-medium">{index + 1}. {option}</span>
                                    {showExplanation && index === problem.answer && (
                                        <CheckCircle className="w-5 h-5 text-green-600" />
                                    )}
                                    {showExplanation && index === selectedAnswer && !isCorrect && (
                                        <XCircle className="w-5 h-5 text-red-600" />
                                    )}
                                </div>
                            </button>
                        )
                    })}
                </div>

                {showExplanation && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-6">
                        <div className="flex items-start space-x-2">
                            <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div>
                                <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-1">해설</h3>
                                <p className="text-blue-800 dark:text-blue-200">{problem.explanation}</p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex gap-3">
                    {!showExplanation ? (
                        <button onClick={submitAnswer} className="btn-primary flex-1">
                            제출하기
                        </button>
                    ) : (
                        <button onClick={nextQuestion} className="btn-primary flex-1">
                            {currentIndex < quiz.length - 1 ? '다음 문제' : '결과 보기'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
