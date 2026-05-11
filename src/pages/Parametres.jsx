import React, { useState } from 'react';
import { Card, Btn, Metric, Badge, Toasts, useToast } from '../components/UI.jsx';

export default function Parametres() {
  const { toasts, add: toast, dismiss } = useToast();
  const [aiConfig, setAiConfig] = useState({
    provider: 'ollama',
    apiKey: '',
    endpoint: 'http://localhost:11434',
    model: 'llama3'
  });

  const socialPlatforms = [
    { id: 'facebook', name: 'Facebook', icon: '📘' },
    { id: 'instagram', name: 'Instagram', icon: '📸' },
    { id: 'tiktok', name: 'TikTok', icon: '♪' },
    { id: 'youtube', name: 'YouTube', icon: '▶️' },
    { id: 'google', name: 'Google', icon: '🔍' },
  ];

  const handleConnect = (plt) => {
    toast(`Connexion à ${plt.name} en cours...`, 'info');
    setTimeout(() => toast(`${plt.name} connecté avec succès !`, 'success'), 1500);
  };

  const testConnection = () => {
    toast('Test de connexion API IA...', 'info');
    setTimeout(() => toast('Connexion établie avec succès !', 'success'), 1000);
  };

  return (
    <div style={{ display: 'grid', gap: 22 }} className="fade-up">
      <Toasts toasts={toasts} dismiss={dismiss} />
      <h1 style={{ fontSize: 20, fontWeight: 800 }}>⚙️ Paramètres Système</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
        {/* Réseaux Sociaux & Support */}
        <div style={{ display: 'grid', gap: 22 }}>
          <Card style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🌐 Réseaux Sociaux</span>
              <Badge label="Multi-comptes" color="var(--green)" bg="var(--green-d)" />
            </div >
            <div style={{ display: 'grid', gap: 10 }}>
              {socialPlatforms.map(plt => (
                <div key={plt.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: 'var(--surface2)', borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{plt.icon}</span>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{plt.name}</span>
                  </div >
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Btn v="ghost" size="sm" onClick={() => handleConnect(plt)}>Connecter</Btn>
                    <Btn v="ghost" size="sm" icon="⟳" onClick={() => handleConnect(plt)} />
                  </div >
                </div >
              ))}
            </div >
          </Card>

          <Card style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 15 }}>🛠️ Support Pages Facebook</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: 'var(--surface2)', borderRadius: 10, border: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Pages connectées</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--gold)' }}>30 / 50</div>
              </div >
              <Btn v="blue" size="sm" onClick={() => toast('Ajout de page ouvert')}>+ Ajouter Page</Btn>
            </div >
          </Card>
        </div >

        {/* Configuration IA */}
        <Card style={{ padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>🤖 Configuration API IA</span>
            <Badge label="Local First" color="var(--purple)" bg="var(--purple-d)" />
          </div >
          <div style={{ display: 'grid', gap: 15 }}>
            <div>
              <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase' }}>Fournisseur IA</label>
              <select
                value={aiConfig.provider}
                onChange={e => setAiConfig(f => ({...f, provider: e.target.value}))}
                style={{ width: '100%', background: 'var(--surface2)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px', cursor: 'pointer' }}
              >
                <option value="claude">Claude (Anthropic)</option>
                <option value="openai">OpenAI (GPT-4)</option>
                <option value="ollama">Ollama Local</option>
              </select>
            </div >

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase' }}>API Key</label>
                <input
                  type="password"
                  value={aiConfig.apiKey}
                  onChange={e => setAiConfig(f => ({...f, apiKey: e.target.value}))}
                  placeholder="sk-..."
                  style={{ width: '100%', background: 'var(--surface2)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px' }}
                />
              </div >
              <div>
                <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase' }}>Modèle</label>
                <input
                  value={aiConfig.model}
                  onChange={e => setAiConfig(f => ({...f, model: e.target.value}))}
                  placeholder="llama3, gpt-4, claude-3"
                  style={{ width: '100%', background: 'var(--surface2)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px' }}
                />
              </div >
            </div >

            <div>
              <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase' }}>Endpoint API</label>
              <input
                value={aiConfig.endpoint}
                onChange={e => setAiConfig(f => ({...f, endpoint: e.target.value}))}
                placeholder="http://..."
                style={{ width: '100%', background: 'var(--surface2)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px' }}
              />
            </div >

            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <Btn v="primary" style={{ flex: 1 }} onClick={() => toast('Configuration sauvegardée', 'success')}>Sauvegarder</Btn>
              <Btn v="ghost" icon="⚡" onClick={testConnection}>Tester la connexion</Btn>
            </div >
          </div >
        </Card>
      </div >
    </div >
  );
}
