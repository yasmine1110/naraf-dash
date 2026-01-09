import React, { useState } from 'react';
import { 
  Save,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  User,
  Shield,
  Bell,
  Mail,
  Globe,
  Key
} from 'lucide-react';

const AdminSettings = () => {
  // État pour les données de l'admin
  const [adminData, setAdminData] = useState({
    name: "Alex Johnson",
    email: "admin@estateadmin.com",
    role: "Super Administrator",
    lastLogin: "Today, 10:30 AM",
    accountCreated: "Jan 15, 2023"
  });

  // État pour le changement de mot de passe
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // État pour les notifications
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    propertyAlerts: true,
    ownerAlerts: true,
    marketingEmails: false,
    weeklyReports: true,
    securityAlerts: true
  });

  // États pour la visibilité des mots de passe
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // État pour les messages de validation
  const [passwordValidation, setPasswordValidation] = useState({
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false,
    passwordsMatch: false
  });

  // Vérification en temps réel des critères du mot de passe
  const validatePassword = (password, confirmPassword) => {
    setPasswordValidation({
      hasMinLength: password.length >= 8,
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      passwordsMatch: password === confirmPassword && password !== ''
    });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...passwordData, [name]: value };
    setPasswordData(updatedData);
    
    // Valider en temps réel
    if (name === 'newPassword') {
      validatePassword(value, passwordData.confirmPassword);
    } else if (name === 'confirmPassword') {
      validatePassword(passwordData.newPassword, value);
    }
  };

  const handleNotificationChange = (setting) => {
    setNotifications(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    
    // Validation finale
    if (!passwordValidation.passwordsMatch) {
      alert("Les mots de passe ne correspondent pas!");
      return;
    }

    const allValid = Object.values(passwordValidation).every(Boolean);
    if (!allValid) {
      alert("Le mot de passe ne respecte pas tous les critères de sécurité!");
      return;
    }

    // Simulation de la mise à jour
    console.log("Mot de passe mis à jour:", passwordData);
    
    // Réinitialiser le formulaire
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    
    alert("Mot de passe mis à jour avec succès!");
  };

  // Critères de sécurité pour le mot de passe
  const securityCriteria = [
    { id: 'length', label: 'Au moins 8 caractères', met: passwordValidation.hasMinLength },
    { id: 'uppercase', label: 'Une majuscule', met: passwordValidation.hasUpperCase },
    { id: 'lowercase', label: 'Une minuscule', met: passwordValidation.hasLowerCase },
    { id: 'number', label: 'Un chiffre', met: passwordValidation.hasNumber },
    { id: 'special', label: 'Un caractère spécial', met: passwordValidation.hasSpecialChar },
    { id: 'match', label: 'Les mots de passe correspondent', met: passwordValidation.passwordsMatch }
  ];

  return (
    <div className="flex-1 p-4 lg:p-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[#0d141b] dark:text-white">Settings</h1>
            <p className="text-[#4c739a] text-base font-normal mt-1">Manage your account settings and security preferences.</p>
          </div>
          <div className="text-sm text-[#4c739a] bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg">
            Last updated: Just now
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Information */}
          <div className="lg:col-span-2 space-y-8">
            {/* Account Information Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary">
                  <User size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">Account Information</h2>
                  <p className="text-sm text-[#4c739a]">Your personal and account details</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#4c739a] mb-2">Full Name</label>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <p className="text-[#0d141b] dark:text-white font-medium">{adminData.name}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#4c739a] mb-2">Email Address</label>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <p className="text-[#0d141b] dark:text-white font-medium">{adminData.email}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#4c739a] mb-2">Account Role</label>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 text-sm font-medium">
                      <Shield size={14} />
                      {adminData.role}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#4c739a] mb-2">Last Login</label>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <p className="text-[#0d141b] dark:text-white font-medium">{adminData.lastLogin}</p>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#4c739a] mb-2">Account Created</label>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <p className="text-[#0d141b] dark:text-white font-medium">{adminData.accountCreated}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Change Password Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-600">
                  <Key size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">Change Password</h2>
                  <p className="text-sm text-[#4c739a]">Update your account password for enhanced security</p>
                </div>
              </div>

              <form onSubmit={handlePasswordSubmit}>
                <div className="space-y-6">
                  {/* Current Password */}
                  <div>
                    <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        name="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        required
                        className="pl-10 w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Enter your current password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4c739a] hover:text-primary"
                      >
                        {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div>
                    <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                      <input
                        type={showNewPassword ? "text" : "password"}
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        required
                        className="pl-10 w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Create a new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4c739a] hover:text-primary"
                      >
                        {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm New Password */}
                  <div>
                    <label className="block text-sm font-medium text-[#0d141b] dark:text-white mb-2">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4c739a]" size={20} />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        required
                        className="pl-10 w-full px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-[#0d141b] dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Confirm your new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4c739a] hover:text-primary"
                      >
                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>

                  {/* Password Security Criteria */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
                    <h3 className="text-sm font-medium text-[#0d141b] dark:text-white mb-3">Password Requirements</h3>
                    <div className="space-y-2">
                      {securityCriteria.map((criterion) => (
                        <div key={criterion.id} className="flex items-center gap-2">
                          {criterion.met ? (
                            <CheckCircle size={16} className="text-green-500" />
                          ) : (
                            <XCircle size={16} className="text-red-500" />
                          )}
                          <span className={`text-sm ${criterion.met ? 'text-green-600' : 'text-[#4c739a]'}`}>
                            {criterion.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={!Object.values(passwordValidation).every(Boolean)}
                      className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      <Save size={20} />
                      Update Password
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column - Preferences */}
          <div className="space-y-8">
            {/* Notification Settings Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600">
                  <Bell size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">Notifications</h2>
                  <p className="text-sm text-[#4c739a]">Manage your notification preferences</p>
                </div>
              </div>

              <div className="space-y-4">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#0d141b] dark:text-white capitalize">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </p>
                      <p className="text-xs text-[#4c739a]">
                        {key.includes('email') ? 'Receive email notifications' : 
                         key.includes('Alerts') ? 'Get instant alerts' : 
                         'Receive weekly updates'}
                      </p>
                    </div>
                    <button
                      onClick={() => handleNotificationChange(key)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${value ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${value ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Tips Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-yellow-600">
                  <Shield size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">Security Tips</h2>
                  <p className="text-sm text-[#4c739a]">Keep your account secure</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Lock size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0d141b] dark:text-white">Use a strong password</p>
                    <p className="text-xs text-[#4c739a]">Include uppercase, lowercase, numbers & symbols</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Mail size={16} className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0d141b] dark:text-white">Keep email updated</p>
                    <p className="text-xs text-[#4c739a]">Ensure your recovery email is current</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <Globe size={16} className="text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0d141b] dark:text-white">Monitor login activity</p>
                    <p className="text-xs text-[#4c739a]">Check for unfamiliar login attempts</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs text-[#4c739a] text-center">
                  Last password change: 30 days ago
                </p>
              </div>
            </div>

            {/* Account Status Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
              <h3 className="text-lg font-bold text-[#0d141b] dark:text-white mb-4">Account Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#4c739a]">Account Status</span>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-xs font-medium">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#4c739a]">Two-Factor Auth</span>
                  <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-full text-xs font-medium">
                    Not Enabled
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#4c739a]">Session Duration</span>
                  <span className="text-sm font-medium text-[#0d141b] dark:text-white">24 Hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;