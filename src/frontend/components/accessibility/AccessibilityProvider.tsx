'use client'

import { Check, Eye, EyeOff, MoveHorizontal, Type, X, Zap } from 'lucide-react'
import {
  createContext,
  type Dispatch,
  type ElementType,
  type ReactNode,
  type SetStateAction,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

type AccessibilitySettings = {
  focusHighlight: boolean
  highContrast: boolean
  reducedMotion: boolean
  textScaling: number
}

type ToggleKey = 'focusHighlight' | 'highContrast' | 'reducedMotion'

type AccessibilityContextValue = {
  isOpen: boolean
  setIsOpen: Dispatch<SetStateAction<boolean>>
  settings: AccessibilitySettings
  setTextScaling: (value: number) => void
  toggleSetting: (key: ToggleKey) => void
}

const STORAGE_KEY = 'msit-accessibility-settings'
const DEFAULT_SETTINGS: AccessibilitySettings = {
  focusHighlight: true,
  highContrast: false,
  reducedMotion: false,
  textScaling: 100,
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null)

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext)
  if (!context) throw new Error('useAccessibility must be used within AccessibilityProvider')
  return context
}

function AccessibilityDialog() {
  const { isOpen, setIsOpen, settings, setTextScaling, toggleSetting } = useAccessibility()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen, setIsOpen])

  if (!isOpen) return null

  const toggles: Array<{
    key: ToggleKey
    label: string
    desc: string
    icon: ElementType
  }> = [
    {
      key: 'focusHighlight',
      label: 'Keyboard Focus Rings',
      desc: 'Show visual boxes around selected elements when using tab key.',
      icon: settings.focusHighlight ? Eye : EyeOff,
    },
    {
      key: 'highContrast',
      label: 'High Contrast Mode',
      desc: 'Maximize text legibility with high-contrast color mapping.',
      icon: Zap,
    },
    {
      key: 'reducedMotion',
      label: 'Reduced Motion',
      desc: 'Disable non-essential animations and transitions.',
      icon: MoveHorizontal,
    },
  ]

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="acc-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal Content */}
      <div className="relative bg-white border border-slate-100 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-5 duration-500">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 id="acc-title" className="text-xl font-black text-slate-900 tracking-tight">
              Accessibility Settings
            </h2>
            <p className="text-sm text-slate-500 font-medium">Customize your browsing experience</p>
          </div>
          <button
            ref={closeButtonRef}
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 transition-colors cursor-pointer"
            aria-label="Close settings"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Settings Body */}
        <div className="p-6 space-y-6">
          {/* Toggles */}
          <div className="space-y-4">
            {toggles.map((item) => (
              <div
                key={item.key}
                className={`p-4 rounded-2xl border transition-all duration-300 flex items-start justify-between gap-4 ${
                  settings[item.key]
                    ? 'bg-primary/5 border-primary/30 ring-1 ring-primary/20'
                    : 'bg-surface border-slate-100'
                }`}
              >
                <div className="flex gap-4">
                  <div
                    className={`p-2 rounded-xl transition-colors ${settings[item.key] ? 'bg-primary text-white' : 'bg-slate-200 text-muted'}`}
                  >
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3
                      className={`text-sm font-bold tracking-tight mb-0.5 ${settings[item.key] ? 'text-primary' : 'text-title'}`}
                    >
                      {item.label}
                    </h3>
                    <p className="text-xs text-muted font-medium leading-relaxed sm:max-w-xs">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSetting(item.key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${settings[item.key] ? 'bg-primary' : 'bg-slate-200'}`}
                  aria-label={item.label}
                  aria-pressed={settings[item.key]}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${settings[item.key] ? 'translate-x-5' : 'translate-x-0'}`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Font Scaling Slider */}
          <div className="p-4 rounded-2xl bg-surface border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-slate-200 text-muted">
                <Type className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-title tracking-tight">Text Scaling</h3>
            </div>
            <div className="px-2">
              <input
                aria-label="Text scaling"
                type="range"
                min="80"
                max="150"
                value={settings.textScaling}
                onChange={(e) => setTextScaling(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary mb-2"
              />
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                <span>Default (100%)</span>
                <span className="text-primary">Current: {settings.textScaling}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-surface border-t border-slate-100 flex justify-end gap-3">
          <button
            onClick={() => setIsOpen(false)}
            className="px-6 py-2.5 bg-title text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-lg hover:bg-body transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            Save Preferences <Check className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS
    } catch {
      return DEFAULT_SETTINGS
    }
  })
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('acc-focus-ring', settings.focusHighlight)
    root.classList.toggle('acc-high-contrast', settings.highContrast)
    root.classList.toggle('acc-reduced-motion', settings.reducedMotion)
    root.style.fontSize =
      settings.textScaling === 100
        ? ''
        : `calc(var(--base-font-size) * ${settings.textScaling / 100})`

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Applying the settings does not depend on persistence.
    }
  }, [settings])

  return (
    <AccessibilityContext.Provider
      value={{
        isOpen,
        setIsOpen,
        setTextScaling: (value) => setSettings((current) => ({ ...current, textScaling: value })),
        settings,
        toggleSetting: (key) => setSettings((current) => ({ ...current, [key]: !current[key] })),
      }}
    >
      {children}
      <AccessibilityDialog />
    </AccessibilityContext.Provider>
  )
}
