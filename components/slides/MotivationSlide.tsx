'use client';

import EditableText from '../EditableText';
import { useEdit } from '@/context/EditContext';

export default function MotivationSlide() {
  const { isEditMode, content } = useEdit();

  // Get problems from context or use defaults
  const getProblems = () => {
    const problems = [];
    for (let i = 1; i <= 3; i++) {
      const title = content?.motivation?.[`problem${i}Title`] || '';
      const desc = content?.motivation?.[`problem${i}Desc`] || '';
      if (title || desc) {
        problems.push({
          icon: ['🔄', '⏱️', '📡'][i - 1],
          title,
          description: desc,
          color: ['from-red-500 to-orange-500', 'from-orange-500 to-yellow-500', 'from-yellow-500 to-red-500'][i - 1],
          index: i,
        });
      }
    }
    return problems.length > 0 ? problems : [
      {
        icon: '🔄',
        title: 'Polling constant',
        description: 'Le client demande sans cesse "Y a-t-il du nouveau?"',
        color: 'from-red-500 to-orange-500',
        index: 1,
      },
      {
        icon: '⏱️',
        title: 'Latence élevée',
        description: 'Délai entre les requêtes et les réponses',
        color: 'from-orange-500 to-yellow-500',
        index: 2,
      },
      {
        icon: '📡',
        title: 'Overhead important',
        description: 'Headers HTTP répétés à chaque requête',
        color: 'from-yellow-500 to-red-500',
        index: 3,
      },
    ];
  };

  const getSolutions = () => {
    const solutions = [];
    for (let i = 1; i <= 3; i++) {
      const title = content?.motivation?.[`solution${i}Title`] || '';
      const desc = content?.motivation?.[`solution${i}Desc`] || '';
      if (title || desc) {
        solutions.push({
          icon: ['🚀', '🔌', '⚡'][i - 1],
          title,
          description: desc,
          color: ['from-green-500 to-emerald-500', 'from-emerald-500 to-teal-500', 'from-teal-500 to-green-500'][i - 1],
          index: i,
        });
      }
    }
    return solutions.length > 0 ? solutions : [
      {
        icon: '🚀',
        title: 'Communication instantanée',
        description: 'Le serveur pousse les données dès qu\'elles sont disponibles',
        color: 'from-green-500 to-emerald-500',
        index: 1,
      },
      {
        icon: '🔌',
        title: 'Connexion persistante',
        description: 'Une seule connexion pour tous les échanges',
        color: 'from-emerald-500 to-teal-500',
        index: 2,
      },
      {
        icon: '⚡',
        title: 'Performances optimales',
        description: 'Moins de bande passante, plus de réactivité',
        color: 'from-teal-500 to-green-500',
        index: 3,
      },
    ];
  };

  const problems = getProblems();
  const solutions = getSolutions();

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">
        <EditableText
          contentKey="motivation.title"
          as="span"
          className="text-5xl font-black text-gray-900"
        />
        {' '}<span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          <EditableText
            contentKey="motivation.titleHighlight"
            as="span"
            className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
          />
        </span>
      </h2>
      <p className="text-center text-gray-500 italic text-lg mb-8">SPOILER</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Problems */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">❌</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              <EditableText
                contentKey="motivation.problemsTitle"
                as="span"
                className="text-2xl font-bold text-gray-900"
              />
            </h3>
          </div>

          <div className="space-y-4">
            {problems.map((problem) => (
              <div
                key={problem.index}
                className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 ${isEditMode ? 'ring-2 ring-yellow-300' : ''}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${problem.color} rounded-xl flex items-center justify-center text-3xl flex-shrink-0`}>
                    {problem.icon}
                  </div>
                  <div className="flex-1">
                    <EditableText
                      contentKey={`motivation.problem${problem.index}Title`}
                      as="h4"
                      className="text-lg font-bold text-gray-900 mb-2"
                    />
                    <EditableText
                      contentKey={`motivation.problem${problem.index}Desc`}
                      as="p"
                      className="text-gray-600"
                      multiline
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Solutions */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">✓</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              <EditableText
                contentKey="motivation.solutionsTitle"
                as="span"
                className="text-2xl font-bold text-gray-900"
              />
            </h3>
          </div>

          <div className="space-y-4">
            {solutions.map((solution) => (
              <div
                key={solution.index}
                className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 ${isEditMode ? 'ring-2 ring-yellow-300' : ''}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${solution.color} rounded-xl flex items-center justify-center text-3xl flex-shrink-0`}>
                    {solution.icon}
                  </div>
                  <div className="flex-1">
                    <EditableText
                      contentKey={`motivation.solution${solution.index}Title`}
                      as="h4"
                      className="text-lg font-bold text-gray-900 mb-2"
                    />
                    <EditableText
                      contentKey={`motivation.solution${solution.index}Desc`}
                      as="p"
                      className="text-gray-600"
                      multiline
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <div className="inline-block bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl px-8 py-4">
          <p className="text-xl font-semibold text-gray-800">
            <EditableText
              contentKey="motivation.conclusion"
              as="span"
              className="text-xl font-semibold text-gray-800"
              multiline
            />
          </p>
        </div>
      </div>
    </div>
  );
}
