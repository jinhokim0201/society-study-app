import { Link } from 'react-router-dom'
import { BookOpen, FileQuestion, BarChart3, TrendingUp, Award, Target } from 'lucide-react'
import { progressStorage } from '../data/curriculum'

export default function HomePage() {
    const completedTopics = progressStorage.getCompleted()

    const features = [
        {
            icon: BookOpen,
            title: '학습하기',
            description: '2022 개정 교육과정 기반 체계적인 사회과목 학습',
            link: '/study',
            color: 'from-blue-500 to-blue-600'
        },
        {
            icon: FileQuestion,
            title: '문제풀이',
            description: '난이도별 실전 문제로 내신 대비',
            link: '/problems',
            color: 'from-purple-500 to-purple-600'
        },
        {
            icon: BarChart3,
            title: '학습결과서',
            description: 'AI 기반 학습 분석 및 맞춤 학습 방향 제시',
            link: '/report',
            color: 'from-green-500 to-green-600'
        }
    ]

    const stats = [
        { icon: Target, label: '학습 완료', value: completedTopics.length, unit: '개' },
        { icon: TrendingUp, label: '학습 진도', value: Math.round((completedTopics.length / 20) * 100), unit: '%' },
        { icon: Award, label: '획득 배지', value: Math.floor(completedTopics.length / 5), unit: '개' },
    ]

    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="card bg-gradient-to-r from-primary-500 to-primary-600 text-white">
                <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="space-y-4 mb-6 md:mb-0">
                        <h2 className="text-3xl md:text-4xl font-bold">
                            사회과목 학습 앱에 오신 것을 환영합니다 🎓
                        </h2>
                        <p className="text-lg text-primary-50">
                            중1부터 고3까지, 내신 대비의 모든 것
                        </p>
                    </div>
                    <div className="flex-shrink-0">
                        <BookOpen className="w-32 h-32 opacity-20" />
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <div key={index} className="card hover:scale-105">
                            <div className="flex items-center space-x-4">
                                <div className="bg-primary-100 dark:bg-primary-900 p-3 rounded-xl">
                                    <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                        {stat.value}<span className="text-lg text-slate-500">{stat.unit}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map((feature, index) => {
                    const Icon = feature.icon
                    return (
                        <Link
                            key={index}
                            to={feature.link}
                            className="group"
                        >
                            <div className="card group-hover:scale-105 h-full">
                                <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-300">
                                    {feature.description}
                                </p>
                                <div className="mt-4 flex items-center text-primary-600 dark:text-primary-400 font-medium">
                                    시작하기
                                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    )
                })}
            </div>

            {/* Quick Tips */}
            <div className="card bg-slate-50 dark:bg-slate-700/50">
                <h3 className="text-lg fond-bold text-slate-900 dark:text-white mb-3">💡 학습 팁</h3>
                <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                    <li className="flex items-start">
                        <span className="text-primary-500 mr-2">•</span>
                        <span>먼저 <strong>학습하기</strong>에서 개념을 완벽히 이해하세요</span>
                    </li>
                    <li className="flex items-start">
                        <span className="text-primary-500 mr-2">•</span>
                        <span><strong>문제풀이</strong>는 난이도를 점진적으로 높여가며 연습하세요</span>
                    </li>
                    <li className="flex items-start">
                        <span className="text-primary-500 mr-2">•</span>
                        <span><strong>학습결과서</strong>를 통해 취약 부분을 집중 공략하세요</span>
                    </li>
                </ul>
            </div>
        </div>
    )
}
