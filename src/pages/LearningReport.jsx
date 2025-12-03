import { useState, useMemo } from 'react'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle, Target } from 'lucide-react'
import { quizResultsStorage } from '../data/problems'
import { curriculum } from '../data/curriculum'

export default function LearningReportPage() {
    const results = quizResultsStorage.get()

    // Analysis
    const analysis = useMemo(() => {
        if (results.length === 0) {
            return {
                totalProblems: 0,
                correctCount: 0,
                accuracy: 0,
                byDifficulty: {},
                byTopic: {},
                weaknesses: [],
                strengths: []
            }
        }

        const correctCount = results.filter(r => r.isCorrect).length
        const accuracy = (correctCount / results.length) * 100

        // By difficulty
        const byDifficulty = results.reduce((acc, r) => {
            if (!acc[r.difficulty]) {
                acc[r.difficulty] = { total: 0, correct: 0 }
            }
            acc[r.difficulty].total++
            if (r.isCorrect) acc[r.difficulty].correct++
            return acc
        }, {})

        // By topic
        const byTopic = results.reduce((acc, r) => {
            if (!acc[r.topicId]) {
                acc[r.topicId] = { total: 0, correct: 0 }
            }
            acc[r.topicId].total++
            if (r.isCorrect) acc[r.topicId].correct++
            return acc
        }, {})

        // Find weaknesses (accuracy < 60%)
        const weaknesses = Object.entries(byTopic)
            .map(([topicId, data]) => ({
                topicId,
                accuracy: (data.correct / data.total) * 100,
                total: data.total
            }))
            .filter(item => item.accuracy < 60)
            .sort((a, b) => a.accuracy - b.accuracy)

        // Find strengths (accuracy >= 80%)
        const strengths = Object.entries(byTopic)
            .map(([topicId, data]) => ({
                topicId,
                accuracy: (data.correct / data.total) * 100,
                total: data.total
            }))
            .filter(item => item.accuracy >= 80)
            .sort((a, b) => b.accuracy - a.accuracy)

        return {
            totalProblems: results.length,
            correctCount,
            accuracy,
            byDifficulty,
            byTopic,
            weaknesses,
            strengths
        }
    }, [results])

    // Chart data
    const difficultyChartData = Object.entries(analysis.byDifficulty).map(([difficulty, data]) => ({
        name: difficulty,
        정답: data.correct,
        오답: data.total - data.correct,
        정답률: ((data.correct / data.total) * 100).toFixed(1)
    }))

    const accuracyData = [
        { name: '정답', value: analysis.correctCount },
        { name: '오답', value: analysis.totalProblems - analysis.correctCount }
    ]

    const COLORS = ['#22c55e', '#ef4444']

    const getTopicName = (topicId) => {
        for (const grade of Object.values(curriculum)) {
            for (const chapter of grade.chapters) {
                const topic = chapter.topics.find(t => t.id === topicId)
                if (topic) return topic.title
            }
        }
        return topicId
    }

    if (results.length === 0) {
        return (
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
                    학습결과서
                </h1>

                <div className="card text-center py-12">
                    <AlertCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-slate-600 dark:text-slate-400 mb-2">
                        아직 문제를 풀지 않았습니다
                    </h2>
                    <p className="text-slate-500 dark:text-slate-500 mb-6">
                        문제풀이 메뉴에서 문제를 풀고 학습 결과를 확인하세요
                    </p>
                    <a href="/problems" className="btn-primary inline-block">
                        문제 풀러 가기
                    </a>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    학습결과서
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                    학습 성과를 분석하고 맞춤 학습 방향을 제시합니다
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">총 문제 수</p>
                            <p className="text-3xl font-bold text-slate-900 dark:text-white">
                                {analysis.totalProblems}
                            </p>
                        </div>
                        <Target className="w-10 h-10 text-slate-300" />
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">정답 수</p>
                            <p className="text-3xl font-bold text-green-600">
                                {analysis.correctCount}
                            </p>
                        </div>
                        <CheckCircle className="w-10 h-10 text-green-300" />
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">정답률</p>
                            <p className="text-3xl font-bold text-primary-600">
                                {analysis.accuracy.toFixed(1)}%
                            </p>
                        </div>
                        <TrendingUp className="w-10 h-10 text-primary-300" />
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="card">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                        난이도별 성적
                    </h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={difficultyChartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="정답" fill="#22c55e" />
                            <Bar dataKey="오답" fill="#ef4444" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                        전체 정답률
                    </h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={accuracyData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={(entry) => `${entry.name}: ${entry.value}`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {accuracyData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Weaknesses & Strengths */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Weaknesses */}
                <div className="card">
                    <div className="flex items-center space-x-2 mb-4">
                        <TrendingDown className="w-5 h-5 text-red-600" />
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            취약 부분
                        </h2>
                    </div>
                    {analysis.weaknesses.length > 0 ? (
                        <div className="space-y-3">
                            {analysis.weaknesses.slice(0, 5).map((item, index) => (
                                <div key={index} className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-medium text-slate-900 dark:text-white text-sm">
                                            {getTopicName(item.topicId)}
                                        </span>
                                        <span className="text-red-600 font-bold">{item.accuracy.toFixed(0)}%</span>
                                    </div>
                                    <div className="w-full bg-red-200 dark:bg-red-900 rounded-full h-2">
                                        <div
                                            className="bg-red-600 h-2 rounded-full"
                                            style={{ width: `${item.accuracy}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <p className="text-sm text-blue-900 dark:text-blue-100">
                                    <strong>💡 학습 방향:</strong> 취약한 주제를 집중적으로 복습하고,
                                    '학습하기' 메뉴에서 개념을 다시 한번 확인하세요.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-slate-500 text-center py-8">취약 부분이 없습니다!</p>
                    )}
                </div>

                {/* Strengths */}
                <div className="card">
                    <div className="flex items-center space-x-2 mb-4">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            강점 부분
                        </h2>
                    </div>
                    {analysis.strengths.length > 0 ? (
                        <div className="space-y-3">
                            {analysis.strengths.slice(0, 5).map((item, index) => (
                                <div key={index} className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-medium text-slate-900 dark:text-white text-sm">
                                            {getTopicName(item.topicId)}
                                        </span>
                                        <span className="text-green-600 font-bold">{item.accuracy.toFixed(0)}%</span>
                                    </div>
                                    <div className="w-full bg-green-200 dark:bg-green-900 rounded-full h-2">
                                        <div
                                            className="bg-green-600 h-2 rounded-full"
                                            style={{ width: `${item.accuracy}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <p className="text-sm text-blue-900 dark:text-blue-100">
                                    <strong>🎉 잘하고 있어요!</strong> 이 주제들은 이미 잘 이해하고 있습니다.
                                    더 어려운 난이도의 문제로 도전해보세요.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-slate-500 text-center py-8">더 많은 문제를 풀어보세요</p>
                    )}
                </div>
            </div>
        </div>
    )
}
