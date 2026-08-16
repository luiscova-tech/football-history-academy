"use client";

import { useState } from "react";

import { Button, Card, Container, Heading, Section, Text } from "@/design-system";
import { CheckIcon, ChevronLeftIcon } from "@/design-system/icons";

// Locale is hardcoded to "es" app-wide (next-intl is only scaffolded, with empty
// messages) — this row selection is local UI state only, same treatment as the
// Welcome screen's "cambiar idioma" link. It doesn't actually switch anything yet.
const LANGUAGES = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
  { code: "pt", label: "Português" },
  { code: "fr", label: "Français" },
] as const;

type LanguageCode = (typeof LANGUAGES)[number]["code"];

interface ToggleRowState {
  notifications: boolean;
  sound: boolean;
  darkMode: boolean;
}

// Preferences below are local UI state only, per this sprint's scope — nothing
// persists them and nothing reads them elsewhere yet.
const INITIAL_TOGGLES: ToggleRowState = {
  notifications: true,
  sound: true,
  darkMode: false,
};

function SectionLabel({ children }: { children: string }) {
  return (
    <Text
      variant="caption"
      className="mb-2 ml-1 font-semibold uppercase tracking-[0.06em] text-faint"
    >
      {children}
    </Text>
  );
}

function ToggleSwitch({ on }: { on: boolean }) {
  return (
    <div
      className={`relative h-[26px] w-11 rounded-full transition-colors ${
        on ? "bg-pitch" : "bg-[#e3ddc9]"
      }`}
    >
      <div
        className={`absolute top-0.5 h-[22px] w-[22px] rounded-full bg-white transition-all ${
          on ? "left-[22px]" : "left-0.5"
        }`}
      />
    </div>
  );
}

export default function SettingsPage() {
  const [language, setLanguage] = useState<LanguageCode>("es");
  const [toggles, setToggles] = useState<ToggleRowState>(INITIAL_TOGGLES);

  function toggle(key: keyof ToggleRowState) {
    setToggles((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <Container className="min-h-screen py-6">
      <Button href="/" variant="ghost" size="sm" className="w-fit gap-1.5">
        <ChevronLeftIcon size={16} />
        Inicio
      </Button>

      <Section className="pt-6">
        <Heading level={1} className="mb-6">
          Ajustes
        </Heading>

        <div className="space-y-7">
          <div>
            <SectionLabel>Idioma</SectionLabel>
            <Card className="divide-y divide-[rgba(11,61,43,0.06)] overflow-hidden !p-0">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                >
                  <span className="text-[14.5px] text-ink">{lang.label}</span>
                  {language === lang.code && (
                    <CheckIcon size={18} className="text-pitch" />
                  )}
                </button>
              ))}
            </Card>
          </div>

          <div>
            <SectionLabel>Preferencias</SectionLabel>
            <Card className="divide-y divide-[rgba(11,61,43,0.06)] overflow-hidden !p-0">
              <button
                type="button"
                onClick={() => toggle("notifications")}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left"
              >
                <span className="text-[14.5px] text-ink">Notificaciones</span>
                <ToggleSwitch on={toggles.notifications} />
              </button>
              <button
                type="button"
                onClick={() => toggle("sound")}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left"
              >
                <span className="text-[14.5px] text-ink">Sonido</span>
                <ToggleSwitch on={toggles.sound} />
              </button>
              <button
                type="button"
                onClick={() => toggle("darkMode")}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left"
              >
                <span className="text-[14.5px] text-ink">Modo oscuro</span>
                <ToggleSwitch on={toggles.darkMode} />
              </button>
            </Card>
          </div>

          <div>
            <SectionLabel>Cuenta</SectionLabel>
            <Card className="divide-y divide-[rgba(11,61,43,0.06)] overflow-hidden !p-0">
              <button type="button" className="w-full px-4 py-3.5 text-left text-[14.5px] text-ink">
                Editar perfil
              </button>
              <button type="button" className="w-full px-4 py-3.5 text-left text-[14.5px] text-ink">
                Ayuda
              </button>
              <button type="button" className="w-full px-4 py-3.5 text-left text-[14.5px] text-danger">
                Cerrar sesión
              </button>
            </Card>
          </div>
        </div>
      </Section>
    </Container>
  );
}
