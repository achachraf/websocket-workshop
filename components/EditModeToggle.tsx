'use client';

import { useEdit } from '@/context/EditContext';
import { exportPresentationToPDF } from '@/utils/pdfExport';

export default function EditModeToggle() {
  const { isEditMode, setIsEditMode, content } = useEdit();

  const resetContent = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser tout le contenu ?')) {
      localStorage.removeItem('presentation-content');
      window.location.reload();
    }
  };

  const exportContent = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = 'presentation-content.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const exportToPDF = async () => {
    try {
      await exportPresentationToPDF();
    } catch (error) {
      console.error('Error exporting to PDF:', error);
      alert('Erreur lors de l\'export PDF. Veuillez réessayer.');
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex gap-2">
      <button
        onClick={() => setIsEditMode(!isEditMode)}
        className={`${
          isEditMode
            ? 'bg-gradient-to-r from-yellow-500 to-orange-500 shadow-xl scale-110'
            : 'bg-gradient-to-r from-gray-600 to-gray-700'
        } text-white font-bold px-6 py-3 rounded-full shadow-lg transform transition hover:scale-110 flex items-center gap-2`}
      >
        <span className="text-xl">{isEditMode ? '✏️' : '👁️'}</span>
        {isEditMode ? 'Mode Édition' : 'Mode Présentation'}
      </button>

      {isEditMode && (
        <div className="flex gap-2 animate-slide-in-right">
          <button
            onClick={exportToPDF}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold px-4 py-3 rounded-full shadow-lg transform transition hover:scale-110"
            title="Exporter en PDF"
          >
            📄
          </button>
          <button
            onClick={exportContent}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold px-4 py-3 rounded-full shadow-lg transform transition hover:scale-110"
            title="Exporter le contenu JSON"
          >
            💾
          </button>
          <button
            onClick={resetContent}
            className="bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold px-4 py-3 rounded-full shadow-lg transform transition hover:scale-110"
            title="Réinitialiser tout"
          >
            🔄
          </button>
        </div>
      )}
    </div>
  );
}
