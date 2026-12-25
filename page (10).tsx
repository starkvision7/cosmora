'use client';

import { useState, useEffect, FormEvent } from 'react';
import { Save, Trash2, CheckCircle2, AlertTriangle } from 'lucide-react';
import Card, { CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useLanguage } from '@/components/providers/LanguageProvider';
import type { Language } from '@/lib/config';

const SETTINGS_KEY = 'cosmora_user_settings';

export default function SettingsPage() {
  const { language: activeLang, setLanguage: setGlobalLanguage, t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [chartStyle, setChartStyle] = useState<'north-indian' | 'south-indian'>(
    'north-indian'
  );
  const [language, setLanguage] = useState<Language>(activeLang);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.fullName) setFullName(parsed.fullName);
          if (parsed.email) setEmail(parsed.email);
          if (parsed.chartStyle) setChartStyle(parsed.chartStyle);
          if (parsed.language) setLanguage(parsed.language);
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const showNotice = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 3000);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    try {
      setGlobalLanguage(language);
      localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({ fullName, email, chartStyle, language })
      );
      showNotice(t.settingsPage.savedNotice);
    } catch {
      // ignore
    }
  };

  const handleClearChatHistory = () => {
    try {
      const raw = localStorage.getItem('cosmora_chat_sessions');
      if (raw) {
        const sessions = JSON.parse(raw);
        for (const s of sessions) {
          localStorage.removeItem(`cosmora_chat_messages_${s.id}`);
        }
      }
      localStorage.removeItem('cosmora_chat_sessions');
      showNotice('All chat history cleared.');
    } catch {
      // ignore
    }
  };

  const handleDeletePersonalData = () => {
    try {
      localStorage.removeItem('cosmora_active_chart');
      localStorage.removeItem('cosmora_saved_charts');
      localStorage.removeItem('cosmora_saved_reports');
      handleClearChatHistory();
      showNotice('All personal charts, reports, and chats deleted.');
    } catch {
      // ignore
    }
  };

  const handleDeleteAccount = async () => {
    handleDeletePersonalData();
    localStorage.removeItem(SETTINGS_KEY);
    setFullName('');
    setEmail('');
    showNotice('Local account data cleared.');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-midnight py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            Account & Jyotish Settings
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Customize your chart style, language, and privacy preferences.
          </p>
        </div>

        {savedNotice && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{savedNotice}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <Card hover={false}>
            <CardHeader>
              <h2 className="text-base font-semibold text-gold">
                Profile Information
              </h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <Input
                label="Full Name"
                type="text"
                placeholder="Your name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </CardBody>
          </Card>

          <Card hover={false}>
            <CardHeader>
              <h2 className="text-base font-semibold text-gold">
                Astrology Preferences
              </h2>
            </CardHeader>
            <CardBody className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm text-text-secondary font-medium block">
                  Preferred Kundli Chart Style
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { id: 'north-indian', label: 'North Indian (Diamond)' },
                      { id: 'south-indian', label: 'South Indian (Grid)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setChartStyle(opt.id)}
                      className={`rounded-lg border px-4 py-3 text-sm font-medium text-left transition-colors cursor-pointer ${
                        chartStyle === opt.id
                          ? 'border-gold bg-gold/15 text-gold-bright'
                          : 'border-border bg-surface text-text-secondary hover:border-gold/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-text-secondary font-medium block">
                  {t.settingsPage.languageLabel}
                </label>
                <select
                  value={language}
                  onChange={(e) => {
                    const nextLang = e.target.value as Language;
                    setLanguage(nextLang);
                    setGlobalLanguage(nextLang);
                  }}
                  className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-gold"
                >
                  <option value="en">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                  <option value="mr">मराठी (Marathi)</option>
                  <option value="gu">ગુજરાતી (Gujarati)</option>
                </select>
              </div>

              <Button type="submit" variant="primary" size="md">
                <Save className="h-4 w-4" />
                Save Preferences
              </Button>
            </CardBody>
          </Card>
        </form>

        {/* Privacy & Data Management */}
        <Card hover={false} className="border-red-500/20">
          <CardHeader>
            <h2 className="text-base font-semibold text-red-400 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Data & Privacy Controls
            </h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
              <div>
                <p className="text-sm font-medium text-text-primary">
                  Clear Chat History
                </p>
                <p className="text-xs text-text-muted">
                  Remove all past AI Jyotish conversations from this browser.
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleClearChatHistory}
              >
                Clear Chats
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
              <div>
                <p className="text-sm font-medium text-text-primary">
                  Delete Personal Birth Data
                </p>
                <p className="text-xs text-text-muted">
                  Delete all saved Kundlis, reports, and chat history.
                </p>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={handleDeletePersonalData}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Data
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-text-primary">
                  Delete Account
                </p>
                <p className="text-xs text-text-muted">
                  Permanently clear your profile and local account data.
                </p>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={handleDeleteAccount}
              >
                Delete Account
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
