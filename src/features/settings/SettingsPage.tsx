import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User as UserIcon, Moon, Sun, Eye, Volume2, Bell, Database, 
  Download, Trash2, LogOut, Check, Sparkles, Smartphone, VolumeX, ArrowLeft, Globe
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useTranslation, LanguageSelector } from '../../i18n';
import { useToast } from '../../components/ui/Toast';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { supabase } from '../../lib/supabase';
import { offlineStore } from '../../lib/offlineStore';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, profile, isGuest, signOut, refreshProfile } = useAuth();
  const { theme, toggleTheme, isSimpleMode, toggleSimpleMode } = useTheme();
  const { fontScale, increaseFontScale, decreaseFontScale, resetFontScale } = useAccessibility();
  const { t } = useTranslation();
  const { showToast } = useToast();

  // Profile Edit State
  const [fullName, setFullName] = useState('');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Settings state in LocalStorage
  const [voiceRate, setVoiceRate] = useState<number>(() => {
    return Number(localStorage.getItem('nexo_global_voice_rate')) || 1.0;
  });

  const [soundEffects, setSoundEffects] = useState<boolean>(() => {
    return localStorage.getItem('nexo_sound_effects') !== 'false';
  });

  const [dailyReminder, setDailyReminder] = useState<boolean>(() => {
    return localStorage.getItem('nexo_daily_reminder') === 'true';
  });

  const [reduceMotion, setReduceMotion] = useState<boolean>(() => {
    return localStorage.getItem('nexo_reduce_motion') === 'true';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
  }, [reduceMotion]);

  const [accentColor, setAccentColor] = useState<string>(() => {
    return localStorage.getItem('nexo_accent_color') || 'indigo';
  });

  // Offline Pending Count
  const [pendingOfflineCount, setPendingOfflineCount] = useState<number>(0);

  useEffect(() => {
    if (profile?.full_name) {
      setFullName(profile.full_name);
    } else if (user?.user_metadata?.full_name) {
      setFullName(user.user_metadata.full_name);
    }
  }, [profile, user]);

  useEffect(() => {
    if (user?.id) {
      offlineStore.getPendingMutations(user.id).then((mutations) => {
        setPendingOfflineCount(mutations.length);
      }).catch(() => {});
    }
  }, [user]);

  // Update Profile Name
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      showToast(t('common.required'), 'error');
      return;
    }

    setIsUpdatingProfile(true);
    try {
      if (user?.id) {
        const { error } = await (supabase as any)
          .from('profiles')
          .update({ full_name: fullName.trim() })
          .eq('id', user.id);

        if (error) throw error;
        await refreshProfile();
        showToast(t('common.updated'), 'success');
      } else {
        showToast(t('common.guestNotice'), 'info');
      }
    } catch {
      showToast(t('common.error'), 'error');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  // Notification Permissions
  const handleRequestNotifications = async () => {
    if (!('Notification' in window)) {
      showToast(t('common.info'), 'error');
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      showToast(t('common.success'), 'success');
      setDailyReminder(true);
      localStorage.setItem('nexo_daily_reminder', 'true');
    } else {
      showToast(t('common.info'), 'info');
    }
  };

  // Export Data JSON
  const handleExportData = async () => {
    try {
      showToast(t('common.loading'), 'info');

      let userTasks = [];
      let userGoals = [];
      let userLists = [];

      if (user?.id) {
        const { data: tasks } = await (supabase as any).from('tasks').select('*');
        const { data: goals } = await (supabase as any).from('goals').select('*');
        const { data: lists } = await (supabase as any).from('lists').select('*');
        userTasks = tasks || [];
        userGoals = goals || [];
        userLists = lists || [];
      }

      const backupData = {
        app: 'NEXO App',
        version: '2.5.0',
        exportedAt: new Date().toISOString(),
        user: {
          id: user?.id,
          email: user?.email,
          fullName,
          isGuest,
        },
        data: {
          tasks: userTasks,
          goals: userGoals,
          lists: userLists,
          preferences: {
            theme,
            isSimpleMode,
            fontScale,
            accentColor,
            soundEffects,
            voiceRate,
          },
        },
      };

      const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nexo-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      showToast(t('common.success'), 'success');
    } catch {
      showToast(t('common.error'), 'error');
    }
  };

  // Clear Local Cache
  const handleClearCache = async () => {
    if (!window.confirm(t('settings.clearLocalDataConfirm'))) return;
    try {
      await offlineStore.clearAllOfflineData();
      setPendingOfflineCount(0);
      showToast(t('common.success'), 'success');
    } catch {
      showToast(t('common.error'), 'error');
    }
  };

  // Accent Colors list
  const accentColors = [
    { id: 'indigo', label: 'Índigo NEXO', bg: 'bg-indigo-600' },
    { id: 'emerald', label: 'Esmeralda', bg: 'bg-emerald-600' },
    { id: 'violet', label: 'Violeta', bg: 'bg-violet-600' },
    { id: 'amber', label: 'Âmbar Sol', bg: 'bg-amber-600' },
    { id: 'rose', label: 'Rosa Vivo', bg: 'bg-rose-600' },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-16 max-w-5xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="primary" className="bg-indigo-500/30 text-indigo-200 border-indigo-400/30">
                NEXO System v2.5.0
              </Badge>
              {isGuest ? (
                <Badge variant="warning">{t('common.guest')}</Badge>
              ) : (
                <Badge variant="success">{t('common.activeTasks') || 'Conta Ativa'}</Badge>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t('settings.title')}
            </h1>

            <p className="text-sm text-indigo-200/80">
              {t('settings.subtitle')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => navigate(-1)}
              variant="outline"
              size="md"
              leftIcon={<ArrowLeft size={18} />}
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 font-bold cursor-pointer"
            >
              {t('common.back')}
            </Button>

            <Button
              onClick={signOut}
              variant="outline"
              size="md"
              leftIcon={<LogOut size={18} />}
              className="bg-white/10 hover:bg-rose-600 hover:border-rose-600 text-white border-white/20 transition-all cursor-pointer"
            >
              {t('common.logout')}
            </Button>
          </div>
        </div>
      </div>

      {/* Grid de Secções de Definições */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Coluna 1 & 2: Definições Principais */}
        <div className="lg:col-span-2 space-y-6">

          {/* 0. Idioma & Região (Destaque Principal) */}
          <Card variant="default" padding="md" className="space-y-4 border-indigo-200 dark:border-indigo-900">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <Globe size={22} />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {t('settings.languageSection')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('settings.languageDesc')}
                </p>
              </div>
            </div>

            <LanguageSelector variant="full" />
          </Card>

          {/* 1. Perfil do Utilizador */}
          <Card variant="default" padding="md" className="space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <UserIcon size={22} />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {t('settings.profileSection')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('auth.fullNameLabel')} & {t('auth.emailLabel')}
                </p>
              </div>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <Input
                label={t('settings.fullNameLabel')}
                placeholder="Ex: Maria Santos"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t('settings.emailLabel')}
                  </label>
                  <input
                    type="text"
                    disabled
                    value={user?.email || t('common.guest')}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    ID
                  </label>
                  <input
                    type="text"
                    disabled
                    value={user?.id ? `${user.id.substring(0, 12)}...` : 'Local'}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={isUpdatingProfile}
                  leftIcon={<Check size={16} />}
                >
                  {t('settings.updateProfileButton')}
                </Button>
              </div>
            </form>
          </Card>

          {/* 2. Aparência & Tema */}
          <Card variant="default" padding="md" className="space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                {theme === 'dark' ? <Moon size={22} /> : <Sun size={22} />}
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {t('settings.appearanceSection')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('settings.themeLabel')}
                </p>
              </div>
            </div>

            {/* Dark Mode & Simple Mode Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Dark Mode Toggle */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold text-slate-900 dark:text-white">
                    {t('settings.themeLabel')}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {theme === 'dark' ? t('common.darkMode') : t('common.lightMode')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  className={`p-2.5 rounded-2xl font-bold transition-all flex items-center gap-2 text-xs border cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/30'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
                  <span>{theme === 'dark' ? t('common.darkMode') : t('common.lightMode')}</span>
                </button>
              </div>

              {/* Simple Mode Toggle */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold text-slate-900 dark:text-white">
                    {t('settings.simpleModeLabel')}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t('settings.simpleModeDesc')}
                  </span>
                </div>

                <input
                  type="checkbox"
                  checked={isSimpleMode}
                  onChange={toggleSimpleMode}
                  className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                />
              </div>

            </div>

            {/* Paleta de Cores de Destaque */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                {t('students.color')}
              </label>
              <div className="flex flex-wrap gap-3">
                {accentColors.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => {
                      setAccentColor(color.id);
                      localStorage.setItem('nexo_accent_color', color.id);
                      showToast(`${t('common.updated')}: ${color.label}`, 'info');
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold text-white transition-all flex items-center gap-2 border cursor-pointer ${color.bg} ${
                      accentColor === color.id ? 'ring-2 ring-offset-2 ring-indigo-500 scale-105 shadow-md' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    {accentColor === color.id && <Check size={14} />}
                    <span>{color.label}</span>
                  </button>
                ))}
              </div>
            </div>

          </Card>

          {/* 3. Acessibilidade & Síntese de Voz */}
          <Card variant="default" padding="md" className="space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <Eye size={22} />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {t('settings.fontSizeLabel')} & {t('settings.soundAndVoiceSection')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('settings.voiceRateLabel')}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              
              {/* Escala de Fonte */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {t('settings.fontSizeLabel')} ({Math.round(fontScale * 100)}%)
                  </span>

                  <div className="flex items-center gap-1.5">
                    <Button variant="outline" size="sm" onClick={decreaseFontScale} disabled={fontScale <= 0.85}>
                      A-
                    </Button>
                    <Button variant="outline" size="sm" onClick={resetFontScale}>
                      100%
                    </Button>
                    <Button variant="outline" size="sm" onClick={increaseFontScale} disabled={fontScale >= 1.45}>
                      A+
                    </Button>
                  </div>
                </div>
              </div>

              {/* Velocidade da Voz */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Volume2 size={16} className="text-indigo-500" />
                    {t('settings.voiceRateLabel')} ({voiceRate}x)
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      if (!('speechSynthesis' in window)) return;
                      const ut = new SpeechSynthesisUtterance("NEXO Digital Hub");
                      ut.rate = voiceRate;
                      window.speechSynthesis.speak(ut);
                    }}
                    className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    🔊 Test
                  </button>
                </div>

                <input
                  type="range"
                  min="0.75"
                  max="1.5"
                  step="0.25"
                  value={voiceRate}
                  onChange={(e) => {
                    const rate = Number(e.target.value);
                    setVoiceRate(rate);
                    localStorage.setItem('nexo_global_voice_rate', rate.toString());
                  }}
                  className="w-full accent-indigo-600"
                />

                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>0.75x</span>
                  <span>1.0x</span>
                  <span>1.5x</span>
                </div>
              </div>

              {/* Reduce Motion */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold text-slate-900 dark:text-white">
                    {t('settings.simpleModeDesc')}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t('common.info')}
                  </span>
                </div>

                <input
                  type="checkbox"
                  checked={reduceMotion}
                  onChange={(e) => {
                    setReduceMotion(e.target.checked);
                    localStorage.setItem('nexo_reduce_motion', String(e.target.checked));
                    showToast(t('common.saved'), 'info');
                  }}
                  className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                />
              </div>

            </div>
          </Card>

        </div>

        {/* Coluna 3: Notificações, Dados & Sistema */}
        <div className="space-y-6">

          {/* Notificações & Alertas */}
          <Card variant="default" padding="md" className="space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <Bell size={22} />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {t('settings.notificationsSection')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('settings.soundEffectsLabel')}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">{t('settings.soundEffectsLabel')}</span>
                <button
                  onClick={() => {
                    setSoundEffects(!soundEffects);
                    localStorage.setItem('nexo_sound_effects', String(!soundEffects));
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 cursor-pointer"
                >
                  {soundEffects ? <Volume2 size={18} className="text-indigo-600" /> : <VolumeX size={18} />}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-800 dark:text-slate-200">{t('settings.dailyReminderLabel')}</span>
                <Button
                  onClick={handleRequestNotifications}
                  variant="outline"
                  size="sm"
                  leftIcon={<Smartphone size={14} />}
                >
                  {dailyReminder ? t('common.completed') : t('settings.requestPermissionButton')}
                </Button>
              </div>
            </div>
          </Card>

          {/* Dados & Armazenamento Offline */}
          <Card variant="default" padding="md" className="space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <Database size={22} />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {t('settings.dataSection')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('settings.exportDataDesc')}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300">{t('common.pendingSync')}</span>
                  <Badge variant={pendingOfflineCount > 0 ? 'warning' : 'success'}>
                    {pendingOfflineCount} {t('common.pending')}
                  </Badge>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t('landing.featureOfflineDesc')}
                </p>
              </div>

              <Button
                onClick={handleExportData}
                variant="secondary"
                size="md"
                leftIcon={<Download size={16} />}
                className="w-full justify-center font-bold cursor-pointer"
              >
                {t('settings.exportDataButton')}
              </Button>

              <Button
                onClick={handleClearCache}
                variant="outline"
                size="sm"
                leftIcon={<Trash2 size={16} />}
                className="w-full justify-center text-rose-600 hover:text-rose-700 border-rose-200 dark:border-rose-900 cursor-pointer"
              >
                {t('settings.clearLocalDataButton')}
              </Button>
            </div>
          </Card>

          {/* Informações do Sistema */}
          <div className="p-4 rounded-3xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-center space-y-2">
            <div className="flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">
              <Sparkles size={16} className="text-indigo-500" />
              {t('settings.versionInfo')}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t('landing.footerCopyright')}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default SettingsPage;

