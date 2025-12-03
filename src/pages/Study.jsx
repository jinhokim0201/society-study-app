import { useState } from 'react'
import { ChevronRight, BookOpen, Check } from 'lucide-react'
import { curriculum, studyContent, progressStorage } from '../data/curriculum'

export default function StudyPage() {
    const [selectedGrade, setSelectedGrade] = useState(null)
    const [selectedChapter, setSelectedChapter] = useState(null)
    const [selectedTopic, setSelectedTopic] = useState(null)
    const [viewingContent, setViewingContent] = useState(false)

    const grades = Object.entries(curriculum)

    const handleTopicSelect = (topicId) => {
        setSelectedTopic(topicId)
        setViewingContent(true)
    }

    const markAsComplete = () => {
        if (selectedTopic) {
            progressStorage.set(selectedTopic, true)
            alert('학습 완료로 표시되었습니다!')
        }
    }

    const currentContent = selectedTopic && studyContent[selectedTopic]
    const completedTopics = progressStorage.getCompleted()

    if (viewingContent && currentContent) {
        return (
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => setViewingContent(false)}
                    className="btn-secondary mb-4"
                >
                    ← 목록으로 돌아가기
                </button>

                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            {currentContent.title}
                        </h1>
                        {!completedTopics.includes(selectedTopic) && (
                            <button onClick={markAsComplete} className="btn-primary text-sm">
                                <Check className="w-4 h-4 inline mr-1" />
                                학습 완료
                            </button>
                        )}
                    </div>

                    <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg mb-6">
                        <p className="text-primary-900 dark:text-primary-100 font-medium">
                            {currentContent.summary}
                        </p>
                    </div>

                    <div
                        className="prose prose-slate dark:prose-invert max-w-none mb-6"
                        dangerouslySetInnerHTML={{ __html: currentContent.content.replace(/\n/g, '<br/>') }}
                    />

                    <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                            핵심 포인트
                        </h3>
                        <ul className="space-y-2">
                            {currentContent.keyPoints.map((point, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="text-primary-500 mr-2">✓</span>
                                    <span className="text-slate-700 dark:text-slate-300">{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    학습하기
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                    학년과 단원을 선택하여 학습을 시작하세요
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Grade Selection */}
                <div className="card">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                        학년 선택
                    </h2>
                    <div className="space-y-2">
                        {grades.map(([key, grade]) => (
                            <button
                                key={key}
                                onClick={() => {
                                    setSelectedGrade(key)
                                    setSelectedChapter(null)
                                    setSelectedTopic(null)
                                }}
                                className={`w-full text-left px-4 py-3 rounded-lg transition-all ${selectedGrade === key
                                        ? 'bg-primary-500 text-white shadow-md'
                                        : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                                    }`}
                            >
                                <div className="font-medium">{grade.name}</div>
                                <div className={`text-sm ${selectedGrade === key ? 'text-primary-100' : 'text-slate-500'}`}>
                                    {grade.subject}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Chapter Selection */}
                <div className="card">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                        단원 선택
                    </h2>
                    {selectedGrade ? (
                        <div className="space-y-2">
                            {curriculum[selectedGrade].chapters.map((chapter) => (
                                <button
                                    key={chapter.id}
                                    onClick={() => {
                                        setSelectedChapter(chapter.id)
                                        setSelectedTopic(null)
                                    }}
                                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${selectedChapter === chapter.id
                                            ? 'bg-primary-500 text-white shadow-md'
                                            : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                                        }`}
                                >
                                    <div className="text-sm font-medium">{chapter.title}</div>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <p className="text-slate-400 text-center py-8">← 학년을 먼저 선택하세요</p>
                    )}
                </div>

                {/* Topic Selection */}
                <div className="card">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                        주제 선택
                    </h2>
                    {selectedChapter ? (
                        <div className="space-y-2">
                            {curriculum[selectedGrade].chapters
                                .find(ch => ch.id === selectedChapter)
                                ?.topics.map((topic) => (
                                    <button
                                        key={topic.id}
                                        onClick={() => handleTopicSelect(topic.id)}
                                        className="w-full text-left px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-all group"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                {completedTopics.includes(topic.id) && (
                                                    <Check className="w-4 h-4 text-primary-600" />
                                                )}
                                                <span className="text-sm font-medium">{topic.title}</span>
                                            </div>
                                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-primary-500" />
                                        </div>
                                    </button>
                                ))}
                        </div>
                    ) : (
                        <p className="text-slate-400 text-center py-8">← 단원을 먼저 선택하세요</p>
                    )}
                </div>
            </div>
        </div>
    )
}
