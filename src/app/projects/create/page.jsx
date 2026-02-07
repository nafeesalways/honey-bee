// app/projects/create/page.jsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Sidebar from '../../../../components/dashboard/Sidebar';
import Header from '../../../../components/dashboard/Header';
import ProjectTypeStep from '../../../../components/projects/ProjectTypeStep';
import ProjectDetailsStep from '../../../../components/projects/ProjectDetailsStep';
import ProjectSettingsStep from '../../../../components/projects/ProjectSettingsStep';
import ProjectBudgetStep from '../../../../components/projects/ProjectBudgetStep';
import ProjectAssignedStep from '../../../../components/projects/ProjectAssignedStep';
import ProjectTargetStep from '../../../../components/projects/ProjectTargetStep';
import ProjectAttachmentStep from '../../../../components/projects/ProjectAttachmentStep';
import ProjectCompletedModal from '../../../../components/projects/ProjectCompletedModal';


const steps = [
  { id: 1, name: 'TYPE', component: ProjectTypeStep },
  { id: 2, name: 'DETAILS', component: ProjectDetailsStep },
  { id: 3, name: 'SETTINGS', component: ProjectSettingsStep },
  { id: 4, name: 'BUDGET', component: ProjectBudgetStep },
  { id: 5, name: 'ASSIGNED', component: ProjectAssignedStep },
  { id: 6, name: 'TARGET', component: ProjectTargetStep },
  { id: 7, name: 'ATTACHMENT', component: ProjectAttachmentStep },
  { id: 8, name: 'COMPLETED', component: null },
];

export default function ProjectCreatePage() {
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showCompletedModal, setShowCompletedModal] = useState(false);
  
  const [formData, setFormData] = useState({
    projectType: '',
    projectName: '',
    description: '',
    startDate: '',
    client: '',
    billingType: '',
    status: '',
    tags: [],
    releaseDate: '',
    budget: '',
    teamMembers: [],
    targetTitle: '',
    targetDescription: '',
    releaseDa: '',
    targetAssigned: '',
    projectTags: [],
    attachments: [],
  });

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      if (currentStep === 7) {
        // Last step - show modal
        setShowCompletedModal(true);
      } else {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCompleteProject = () => {
    // Handle project creation
    console.log('Project Created:', formData);
    setShowCompletedModal(false);
    router.push('/projects');
  };

  const CurrentStepComponent = steps[currentStep - 1].component;

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 overflow-hidden">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        <main className="flex-1 overflow-y-auto pb-20 md:pb-24">
          {/* Breadcrumb */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 md:px-6 py-3 md:py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h1 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white">Projects</h1>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Home / Create
                </p>
              </div>
              <button
                onClick={() => router.push('/projects')}
                className="px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors w-full sm:w-auto"
              >
                Cancel
              </button>
            </div>
          </div>

          {/* Step Indicator - Desktop */}
          <div className="hidden md:block bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <div className="px-4 md:px-6 py-4">
              <div className="flex items-center justify-between max-w-5xl mx-auto">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div className={`w-full h-1 transition-all duration-300 ${
                        currentStep > index + 1
                          ? 'bg-blue-600'
                          : currentStep === index + 1
                          ? 'bg-blue-600'
                          : 'bg-gray-200 dark:bg-gray-700'
                      } ${index === 0 ? 'rounded-l' : ''} ${
                        index === steps.length - 1 ? 'rounded-r' : ''
                      }`} />
                      <div className="mt-2 text-xs font-medium uppercase tracking-wider">
                        <span className={`transition-colors duration-200 ${
                          currentStep === index + 1
                            ? 'text-blue-600 dark:text-blue-400'
                            : currentStep > index + 1
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-gray-400 dark:text-gray-500'
                        }`}>
                          {step.name}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Step Indicator - Mobile (Simplified) */}
          <div className="md:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <div className="px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                  Step {currentStep} of {steps.length}
                </span>
                <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {steps[currentStep - 1].name}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStep / steps.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Step Content */}
          <div className="p-4 md:p-6">
            <div className="max-w-5xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-6">
                {CurrentStepComponent && (
                  <CurrentStepComponent
                    formData={formData}
                    updateFormData={updateFormData}
                  />
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Navigation Buttons - Fixed Bottom */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 md:px-6 py-3 md:py-4 z-10">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex-1 sm:flex-initial px-4 md:px-6 py-2 text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span className="hidden sm:inline">PREVIOUS</span>
              <span className="sm:hidden">PREV</span>
            </button>
            
            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span>{currentStep}</span>
              <span>/</span>
              <span>{steps.length}</span>
            </div>
            
            <button
              onClick={handleNext}
              className="flex-1 sm:flex-initial px-4 md:px-6 py-2 text-xs md:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              {currentStep === 7 ? 'SAVE' : 'NEXT'}
              <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Completed Modal */}
      {showCompletedModal && (
        <ProjectCompletedModal
          onClose={() => setShowCompletedModal(false)}
          onCreate={handleCompleteProject}
        />
      )}
    </div>
  );
}
