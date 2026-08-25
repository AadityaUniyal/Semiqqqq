'use client';

import { useState } from 'react';
import { Settings, Shield, Key, Users, Lock, CheckCircle2, Copy, Trash2, Plus } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';

export default function SettingsPage() {
  const { user, currentOrg } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'api-keys' | 'team'>('security');
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [apiKeys, setApiKeys] = useState([
    { id: 'key-1', name: 'Production Data Pipeline Key', prefix: 'sen_live_9f8a...', created: '2026-08-20' },
  ]);
  const [newKeyName, setNewKeyName] = useState('');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName) return;
    const randomPart = Math.random().toString(36).substring(2, 15);
    const fullKey = `sen_live_${randomPart}_${Date.now()}`;
    const newEntry = {
      id: `key-${Date.now()}`,
      name: newKeyName,
      prefix: `${fullKey.substring(0, 14)}...`,
      created: new Date().toISOString().split('T')[0],
    };
    setApiKeys([...apiKeys, newEntry]);
    setGeneratedKey(fullKey);
    setNewKeyName('');
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-primary-400" />
          <span>Workspace & Security Settings</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Manage your enterprise profile, multi-factor authentication, scoped API keys, and RBAC governance.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xs">
        {[
          { id: 'security', label: 'Security & MFA', icon: Shield },
          { id: 'api-keys', label: 'API Keys', icon: Key },
          { id: 'team', label: 'Team & RBAC', icon: Users },
          { id: 'profile', label: 'User Profile', icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary-500/10 text-primary-400 border border-primary-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
            <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Multi-Factor Authentication (MFA / Passkeys)</span>
            </h2>
            <p className="text-xs text-slate-400">
              Enforces cryptographic 2FA verification on every session login (OWASP A07 Authentication baseline).
            </p>

            <div className="flex items-center justify-between p-4 rounded-xl bg-navy-950/70 border border-slate-800">
              <div className="space-y-0.5">
                <span className="font-semibold text-sm text-slate-200">TOTP Authenticator App</span>
                <p className="text-xs text-slate-500">Google Authenticator, 1Password, or YubiKey hardware tokens</p>
              </div>
              <button
                onClick={() => setMfaEnabled(!mfaEnabled)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors ${
                  mfaEnabled ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {mfaEnabled ? 'ACTIVE & ENFORCED' : 'DISABLED'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* API Keys Tab */}
      {activeTab === 'api-keys' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                  <Key className="w-4 h-4 text-primary-400" />
                  <span>Scoped Enterprise API Keys</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Use for automated ETL connectors, webhook ingestions, and CI/CD pipelines.
                </p>
              </div>
              <button
                onClick={() => setShowKeyModal(true)}
                className="px-3 py-1.5 rounded-lg bg-primary-500 hover:bg-blue-600 text-white font-medium text-xs flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create New API Key</span>
              </button>
            </div>

            <div className="rounded-xl border border-slate-800 bg-navy-950/50 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-navy-900/80 text-slate-400 font-mono border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Key Label</th>
                    <th className="px-4 py-3">Key Prefix</th>
                    <th className="px-4 py-3">Created</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {apiKeys.map((k) => (
                    <tr key={k.id}>
                      <td className="px-4 py-3 font-medium text-slate-200">{k.name}</td>
                      <td className="px-4 py-3 font-mono text-primary-400">{k.prefix}</td>
                      <td className="px-4 py-3 text-slate-500 font-mono">{k.created}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setApiKeys(apiKeys.filter((item) => item.id !== k.id))}
                          className="p-1 text-slate-500 hover:text-red-400 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Team Tab */}
      {activeTab === 'team' && (
        <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <Users className="w-4 h-4 text-primary-400" />
            <span>Workspace Members & RBAC Roles</span>
          </h2>
          <div className="rounded-xl border border-slate-800 bg-navy-950/50 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-navy-900/80 text-slate-400 font-mono border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Member Email</th>
                  <th className="px-4 py-3">Assigned Role</th>
                  <th className="px-4 py-3">Permissions Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="px-4 py-3 font-medium text-slate-200">{user?.email || 'analyst@enterprise.com'}</td>
                  <td className="px-4 py-3 font-mono text-emerald-400 font-bold">OWNER</td>
                  <td className="px-4 py-3 text-slate-400">Full Workspace Governance & Approval Authority</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
          <h2 className="text-base font-semibold text-slate-100">User Identity & Tenant Context</h2>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-500 block uppercase font-semibold">User Email</span>
              <span className="text-slate-200 font-mono mt-0.5 block">{user?.email || 'analyst@enterprise.com'}</span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase font-semibold">Organization Slug</span>
              <span className="text-slate-200 font-mono mt-0.5 block">{currentOrg?.slug || 'enterprise-retail'}</span>
            </div>
          </div>
        </div>
      )}

      {/* Create Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="p-6 rounded-2xl border border-slate-800 bg-navy-900 shadow-2xl max-w-md w-full space-y-4">
            <h3 className="font-bold text-base text-slate-100">Create Scoped API Key</h3>
            {!generatedKey ? (
              <form onSubmit={handleCreateKey} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Key Description</label>
                  <input
                    type="text"
                    required
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    className="w-full px-3 py-2 bg-navy-950 border border-slate-700 rounded-lg text-xs text-white"
                    placeholder="e.g. Snowflake Ingestion Connector"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowKeyModal(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-300"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="px-3 py-1.5 rounded-lg bg-primary-500 text-xs text-white font-medium">
                    Generate Key
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-navy-950 border border-emerald-500/30 text-xs font-mono text-emerald-400 break-all">
                  {generatedKey}
                </div>
                <p className="text-[11px] text-amber-400">Copy this key now. It will not be shown again.</p>
                <button
                  onClick={() => {
                    setShowKeyModal(false);
                    setGeneratedKey(null);
                  }}
                  className="w-full py-2 bg-slate-800 text-xs font-medium text-white rounded-lg"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
