import { createFileRoute } from "@tanstack/react-router";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CATEGORY_REGISTRY } from '../data/categoryRegistry';
import { CategoryBundle, CategoryId, ModelStyleId } from '../types/simulator';
import { personalizeBundle } from '../utils/personalize';
import { HomeSetup } from '../components/HomeSetup';
import { ModelComparison } from '../components/ModelComparison';
import { SitePreviewShell } from '../components/SitePreviewShell';
import { WhatsAppActionModal } from '../components/WhatsAppActionModal';
import { CINEMATIC_EASE } from '../components/CinematicMotion';

type SimulatorView = 'home' | 'comparison' | 'preview';

function Index() {
  const [view, setView] = useState<SimulatorView>('home');
  const [companyName, setCompanyName] = useState('');
  const [companyAddress, setCompanyAddress] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | null>(null);
  const [rawBundle, setRawBundle] = useState<CategoryBundle | null>(null);
  const [activeStyle, setActiveStyle] = useState<ModelStyleId>('premium');
  const [isLoadingCategory, setIsLoadingCategory] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [whatsAppModal, setWhatsAppModal] = useState<{
    open: boolean;
    modelLabel: string;
  }>({ open: false, modelLabel: 'Modelo 2: Premium' });

  const personalizedBundle = useMemo(() => {
    if (!rawBundle) return null;
    return personalizeBundle(rawBundle, companyName, companyAddress);
  }, [rawBundle, companyName, companyAddress]);

  const handleSelectCategory = async (categoryId: CategoryId) => {
    const entry = CATEGORY_REGISTRY.find((c) => c.id === categoryId);
    if (!entry) return;

    setIsLoadingCategory(true);
    setLoadError(null);
    setSelectedCategoryId(categoryId);

    try {
      const loaded = await entry.load();
      setRawBundle(loaded);
      setActiveStyle('premium');
      setView('preview');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setLoadError('Não foi possível carregar os sites deste nicho. Tente novamente.');
    } finally {
      setIsLoadingCategory(false);
    }
  };

  const handleOpenModel = (styleId: ModelStyleId) => {
    setActiveStyle(styleId);
    setView('preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWhatsApp = (modelLabel: string) => {
    setWhatsAppModal({ open: true, modelLabel });
  };

  const activeCategoryName =
    personalizedBundle?.name ||
    CATEGORY_REGISTRY.find((c) => c.id === selectedCategoryId)?.name ||
    'Nicho não selecionado';

  return (
    <MotionConfig reducedMotion="user">
      {loadError && (
        <div className="bg-rose-950/90 border-b border-rose-500/30 text-rose-100 px-4 py-3 text-xs text-center">
          {loadError}
        </div>
      )}

      <AnimatePresence>
        {isLoadingCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#050811]/85 backdrop-blur-md flex items-center justify-center p-4"
            role="status"
            aria-live="polite"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="rounded-xl bg-[#0D1322] border border-[#D4AF37]/30 px-6 py-4 text-sm text-slate-200 shadow-2xl"
            >
              Preparando os 3 sites prontos para {companyName.trim() || 'sua empresa'}...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div
            key="view-home"
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
          >
            <HomeSetup
              companyName={companyName}
              onCompanyNameChange={setCompanyName}
              companyAddress={companyAddress}
              onCompanyAddressChange={setCompanyAddress}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={handleSelectCategory}
              onRequestWhatsApp={(categoryId) => {
                setSelectedCategoryId(categoryId);
                handleOpenWhatsApp('Atendimento inicial KRYA');
              }}
              isLoadingCategory={isLoadingCategory}
            />
          </motion.div>
        )}

        {view === 'comparison' && personalizedBundle && (
          <motion.div
            key="view-comparison"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
          >
            <ModelComparison
              bundle={personalizedBundle}
              companyName={companyName.trim() || 'Sua Empresa'}
              onChangeCategory={() => setView('home')}
              onOpenModel={handleOpenModel}
              onRequestWhatsApp={handleOpenWhatsApp}
            />
          </motion.div>
        )}

        {view === 'preview' && personalizedBundle && (
          <motion.div
            key="view-preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
          >
            <SitePreviewShell
              bundle={personalizedBundle}
              activeStyle={activeStyle}
              companyName={companyName.trim() || 'Sua Empresa'}
              onSelectStyle={setActiveStyle}
              onBackToModels={() => setView('home')}
              onRequestWhatsApp={handleOpenWhatsApp}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <WhatsAppActionModal
        isOpen={whatsAppModal.open}
        onClose={() => setWhatsAppModal((prev) => ({ ...prev, open: false }))}
        companyName={companyName.trim()}
        categoryName={activeCategoryName}
        modelLabel={whatsAppModal.modelLabel}
      />
    </MotionConfig>
  );
}


export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "KRYA Site Simulator — Sites Profissionais" },
    { name: "description", content: "Personalize sua empresa e compare três sites profissionais em dez segmentos com a KRYA." },
    { property: "og:title", content: "KRYA Site Simulator" },
    { property: "og:description", content: "Veja sua empresa em sites modernos, premium e minimalistas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});
