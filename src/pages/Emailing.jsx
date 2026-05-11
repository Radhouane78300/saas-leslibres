import React, { useState, useEffect } from 'react';
import { Card, Btn, Metric, Badge, Toasts, useToast, Spin, Modal, PB } from '../components/UI.jsx';

export default function Emailing() {
  const { toasts, add: toast, dismiss } = useToast();
  const [activeTab, setActiveTab] = useState('config');
  const [loading, setLoading] = useState(false);

  // Gmail Config State
  const [config, setConfig] = useState({
    email: '',
    clientId: '',
    clientSecret: '',
    refreshToken: '',
    method: 'oauth2'
  });
  const [connStatus, setConnStatus] = useState('disconnected'); // disconnected, connected, error

  // Email Composer State
  const [email, setEmail] = useState({
    to: '',
    subject: '',
    body: '',
    type: 'html'
  });

  // AI Writer State
  const [aiPrompt, setAiPrompt] = useState({
    goal: '',
    audience: '',
    tone: 'professionnel'
  });
  const [aiGen, setAiGen] = useState(false);

  // Contacts State
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Ahmed Ben Salah', email: 'ahmed@example.tn', category: 'Militant', region: 'Tunis' },
    { id: 2, name: 'Sonia Mansour', email: 'sonia@example.tn', category: 'Donateur', region: 'Sousse' },
  ]);

  // Campaigns State
  const [campaigns, setCampaigns] = useState([
    { id: 1, name: 'Lancement Campagne Été', date: '2026-05-10', audience: '1200', status: 'envoyée' },
    { id: 2, name: 'Recrutement Jeunesse', date: '2026-05-15', audience: '500', status: 'planifiée' },
  ]);

  const connectGmail = async () => {
    setLoading(true);
    toast('Tentative de connexion à l\'API Gmail...', 'info');
    try {
      // Real integration would call backend /api/auth/gmail/connect
      // We simulate a successful response for the UI flow
      setTimeout(() => {
        setConnStatus('connected');
        setLoading(false);
        toast('Gmail connecté avec succès !', 'success');
      }, 1500);
    } catch (e) {
      setConnStatus('error');
      setLoading(false);
      toast('Erreur de connexion Gmail', 'error');
    }
  };

  const generateEmailAI = async () => {
    setAiGen(true);
    toast('L\'IA rédige votre email...', 'info');
    try {
      // Real call to contentApi.generateEmail
      setTimeout(() => {
        setEmail({
          to: '',
          subject: 'Action Urgente : Ensemble pour la Tunisie 🇹🇳',
          body: 'Cher(e) citoyen(ne),\n\nLe moment est venu d\'agir pour notre avenir. Nous vous invitons à rejoindre notre mouvement pour construire une Tunisie plus juste et prospère...\n\n[CTA: Je rejoins le mouvement]',
          type: 'text'
        });
        setAiGen(false);
        toast('Email optimisé par l\'IA !', 'success');
      }, 2000);
    } catch (e) {
      setAiGen(false);
      toast('Erreur IA', 'error');
    }
  };

  const sendEmail = async () => {
    if (!email.to || !email.subject) return toast('Destinataire et sujet requis', 'error');
    setLoading(true);
    toast('Envoi de l\'email en cours...', 'info');
    try {
      // Backend call to /api/email/send
      setTimeout(() => {
        setLoading(false);
        toast('Email envoyé avec succès !', 'success');
      }, 1000);
    } catch (e) {
      setLoading(false);
      toast('Échec de l\'envoi', 'error');
    }
  };

  return (
    <div style={{ display: 'grid', gap: 22 }} className="fade-up">
      <Toasts toasts={toasts} dismiss={dismiss} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: 20, fontWeight: 800 }}>✉️ Emailing Studio</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <Badge
            label={connStatus === 'connected' ? 'Gmail Connecté' : 'Gmail Déconnecté'}
            color={connStatus === 'connected' ? 'var(--green)' : 'var(--red)'}
            bg={connStatus === 'connected' ? 'var(--green-d)' : 'var(--red-d)'}
          />
        </div >
      </div>

      {/* Navigation Interne */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        {[
          { id: 'config', label: '⚙️ Config', icon: '⚙️' },
          { id: 'compose', label: '✍️ Composer', icon: '✍️' },
          { id: 'contacts', label: '👥 Contacts', icon: '👥' },
          { id: 'campaigns', label: '🚀 Campagnes', icon: '🚀' },
          { id: 'analytics', label: '📈 Stats', icon: '📈' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              cursor: 'pointer',
              fontFamily: 'var(--font)',
              fontSize: 12,
              fontWeight: 600,
              background: activeTab === t.id ? 'var(--gold)' : 'var(--surface2)',
              color: activeTab === t.id ? '#000' : 'var(--dim)',
              border: 'none',
              transition: 'all .2s'
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'config' && (
        <div style={{ display: 'grid', gap: 22 }}>
          <Card style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 20 }}>Configuration API Gmail</div>
            <div style={{ display: 'grid', gap: 15 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
                <div>
                  <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Méthode de connexion</label>
                  <select
                    value={config.method}
                    onChange={e => setConfig({...config, method: e.target.value})}
                    style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px' }}
                  >
                    <option value="oauth2">Gmail OAuth 2.0 (Recommandé)</option>
                    <option value="smtp">SMTP Gmail</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Email Gmail</label>
                  <input
                    value={config.email}
                    onChange={e => setConfig({...config, email: e.target.value})}
                    placeholder="nom@gmail.com"
                    style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px' }}
                  />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
                <div>
                  <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Client ID</label>
                  <input
                    value={config.clientId}
                    onChange={e => setConfig({...config, clientId: e.target.value})}
                    placeholder="xxxx.apps.googleusercontent.com"
                    style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Client Secret</label>
                  <input
                    type="password"
                    value={config.clientSecret}
                    onChange={e => setConfig({...config, clientSecret: e.target.value})}
                    placeholder="••••••••"
                    style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px' }}
                  />
                </div>
              </div>
              <div>
                <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Refresh Token</label>
                <input
                  type="password"
                  value={config.refreshToken}
                  onChange={e => setConfig({...config, refreshToken: e.target.value})}
                  placeholder="••••••••"
                  style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                <Btn v="primary" onClick={connectGmail} disabled={loading} icon={loading ? <Spin size={12}/> : '🔌'}>Connecter Gmail</Btn>
                <Btn v="ghost" onClick={() => setConnStatus('disconnected')}>Déconnecter</Btn>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'compose' && (
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 22 }}>
          {/* AI Assistant Side Panel */}
          <Card style={{ padding: 18, background: 'rgba(108, 99, 255, 0.05)', border: '1px solid rgba(108, 99, 255, 0.2)' }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🤖 AI Email Writer</span>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              <div>
                <label style={{ fontSize: 10, color: 'var(--muted)', display: 'block', marginBottom: 5 }}>Objectif</label>
                <textarea
                  value={aiPrompt.goal}
                  onChange={e => setAiPrompt({...aiPrompt, goal: e.target.value})}
                  placeholder="ex: Recrutement de militants à Sfax"
                  style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px', fontSize: 12 }}
                  rows={3}
                />
              </div>
              <div>
                <label style={{ fontSize: 10, color: 'var(--muted)', display: 'block', marginBottom: 5 }}>Audience</label>
                <input
                  value={aiPrompt.audience}
                  onChange={e => setAiPrompt({...aiPrompt, audience: e.target.value})}
                  placeholder="ex: Jeunes diplômés 20-25 ans"
                  style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px', fontSize: 12 }}
                />
              </div>
              <div>
                <label style={{ fontSize: 10, color: 'var(--muted)', display: 'block', marginBottom: 5 }}>Ton</label>
                <select
                  value={aiPrompt.tone}
                  onChange={e => setAiPrompt({...aiPrompt, tone: e.target.value})}
                  style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '8px', fontSize: 12 }}
                >
                  <option value="professionnel">Professionnel</option>
                  <option value="enthousiaste">Enthousiaste</option>
                  <option value="urgent">Urgent / Mobilisation</option>
                  <option value="empathique">Empathique</option>
                </select>
              </div>
              <Btn v="blue" onClick={generateEmailAI} disabled={aiGen} icon={aiGen ? <Spin size={12}/> : '✨'}>
                {aiGen ? 'Génération...' : 'Générer Email IA'}
              </Btn>
            </div>
          </Card>

          {/* Email Editor */}
          <Card style={{ padding: 20 }}>
            <div style={{ display: 'grid', gap: 15 }}>
              <div>
                <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Destinataires</label>
                <input
                  value={email.to}
                  onChange={e => setEmail({...email, to: e.target.value})}
                  placeholder="email@example.com, ..."
                  style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '10px', fontSize: 13 }}
                />
              </div>
              <div>
                <label style={{ fontSize: 11, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Sujet</label>
                <input
                  value={email.subject}
                  onChange={e => setEmail({...email, subject: e.target.value})}
                  placeholder="Sujet de l'email..."
                  style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: '10px', fontSize: 13 }}
                />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <label style={{ fontSize: 11, color: 'var(--muted)' }}>Contenu</label>
                  <div style={{ display: 'flex', gap: 5 }}>
                    <button onClick={() => setEmail({...email, type: 'text'})} style={{ fontSize: 10, background: email.type === 'text' ? 'var(--gold)' : 'var(--surface2)', color: email.type === 'text' ? '#000' : 'var(--dim)', border: 'none', padding: '2px 8px', borderRadius: 4, cursor: 'pointer' }}>Texte</button>
                    <button onClick={() => setEmail({...email, type: 'html'})} style={{ fontSize: 10, background: email.type === 'html' ? 'var(--gold)' : 'var(--surface2)', color: email.type === 'html' ? '#000' : 'var(--dim)', border: 'none', padding: '2px 8px', borderRadius: 4, cursor: 'pointer' }}>HTML</button>
                  </div>
                </div>
                <textarea
                  rows={12}
                  value={email.body}
                  onChange={e => setEmail({...email, body: e.target.value})}
                  placeholder="Rédigez votre message ici..."
                  style={{ width: '100%', background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)', borderRadius: 8, padding: '12px', fontSize: 14, fontFamily: 'var(--font)', lineHeight: 1.6, resize: 'vertical' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <Btn v="ghost" onClick={() => toast('Brouillon enregistré', 'success')}>Enregistrer Brouillon</Btn>
                <Btn v="primary" onClick={sendEmail} disabled={loading} icon={loading ? <Spin size={12}/> : '🚀'}>
                  {loading ? 'Envoi...' : 'Envoyer Maintenant'}
                </Btn>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'contacts' && (
        <div style={{ display: 'grid', gap: 22 }}>
          <Card style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700 }}>Gestion des Contacts</h3>
              <div style={{ display: 'flex', gap: 8 }}>
                <Btn v="ghost" size="sm" icon="📥">Importer CSV</Btn>
                <Btn v="primary" size="sm" icon="+">Ajouter Contact</Btn>
              </div>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {contacts.map(c => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--surface2)', borderRadius: 8, border: '1px solid var(--border)', fontSize: 13 }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--gold)', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{c.name[0]}</div>
                    <div>
                      <div style={{ fontWeight: 700 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{c.email}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Badge label={c.category} color="var(--blue)" bg="var(--blue-d)" />
                    <span style={{ fontSize: 11, color: 'var(--dim)' }}>{c.region}</span>
                    <button onClick={() => setContacts(prev => prev.filter(x => x.id !== c.id))} style={{ background: 'none', border: 'none', color: 'var(--red)', cursor: 'pointer', fontSize: 14 }}>✕</button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'campaigns' && (
        <div style={{ display: 'grid', gap: 22 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 15 }}>
            <Card style={{ padding: 15, textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' }}>Brouillons</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--dim)' }}>4</div>
            </Card>
            <Card style={{ padding: 15, textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' }}>Planifiées</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--gold)' }}>2</div>
            </Card>
            <Card style={{ padding: 15, textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' }}>Envoyées</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--green)' }}>12 la semaine dernière</div>
            </Card>
          </div>
          <Card style={{ padding: 20 }}>
             <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 15 }}>Historique des Campagnes</div>
             <div style={{ display: 'grid', gap: 10 }}>
               {campaigns.map(camp => (
                 <div key={camp.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 15, alignItems: 'center', padding: '12px', background: 'var(--surface2)', borderRadius: 8, border: '1px solid var(--border)', fontSize: 13 }}>
                   <span style={{ fontWeight: 600 }}>{camp.name}</span>
                   <span style={{ color: 'var(--muted)' }}>{camp.date}</span>
                   <span style={{ fontFamily: 'var(--mono)' }}>{camp.audience} pers.</span>
                   <Badge label={camp.status} color={camp.status === 'envoyée' ? 'var(--green)' : 'var(--gold)'} bg={camp.status === 'envoyée' ? 'var(--green-d)' : 'var(--gold-d)'} />
                 </div>
               ))}
             </div>
          </Card>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div style={{ display: 'grid', gap: 22 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 15 }}>
            <Metric label="Emails Envoyés" value="14,200" color="var(--blue)" />
            <Metric label="Taux d'ouverture" value="64.2%" color="var(--green)" />
            <Metric label="Taux de clic" value="12.8%" color="var(--gold)" />
            <Metric label="Taux d'erreur" value="0.4%" color="var(--red)" />
          </div>
          <Card style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 15 }}>Performance Hebdomadaire</div>
            <div style={{ display: 'flex', gap: 5, alignItems: 'flex-end', height: 120, marginBottom: 20 }}>
              {[40, 70, 45, 90, 65, 80, 55].map((v, i) => (
                <div key={i} style={{ flex: 1, background: 'var(--blue)', borderRadius: '4px 4px 0 0', height: `${v}%`, transition: 'height .3s' }} />
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--muted)' }}>
              <span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span><span>Dim</span>
            </div>
          </Card>
          <Card style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 15 }}>⚙️ Automatisations Actives</div>
            <div style={{ display: 'grid', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--surface2)', borderRadius: 8, border: '1px solid var(--border)', fontSize: 13 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 16 }}>👋</span>
                  <span>Email de Bienvenue (Séquence A)</span>
                </div>
                <Badge label="Actif" color="var(--green)" bg="var(--green-d)" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--surface2)', borderRadius: 8, border: '1px solid var(--border)', fontSize: 13 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 16 }}>🔄</span>
                  <span>Relance automatique (J+3)</span>
                </div>
                <Badge label="Actif" color="var(--green)" bg="var(--green-d)" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--surface2)', borderRadius: 8, border: '1px solid var(--border)', fontSize: 13 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 16 }}>📅</span>
                  <span>Newsletter Mensuelle Planifiée</span>
                </div>
                <Badge label="Pause" color="var(--orange)" bg="var(--orange-d)" />
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
