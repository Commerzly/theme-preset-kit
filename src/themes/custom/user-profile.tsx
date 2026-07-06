// themes/default/user-profile.tsx
'use client';

import {
	useState,
	useEffect,
	UserProfileProps,
	UpdateProfileRequest,
	ChangePasswordRequest,
	Image,
	usePrimaryColors,
} from '../imports';
import { addAlpha } from '@/lib/color-utils';

const UserProfile = ({
  user,
  loading,
  error,
  onUpdateProfile,
  onChangePassword,
  onUploadAvatar,
}: UserProfileProps) => {
  const colors = usePrimaryColors();
  const [activeTab, setActiveTab] = useState<'profile' | 'security'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [profileForm, setProfileForm] = useState<UpdateProfileRequest>({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    gender: user?.gender || 'male',
  });
  const [passwordForm, setPasswordForm] = useState<ChangePasswordRequest>({
    oldPassword: '',
    password: '',
    confirmPassword: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Sync form state when user data loads
  useEffect(() => {
    if (user) {
      setProfileForm({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        gender: user.gender || 'male',
      });
    }
  }, [user]);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await onUpdateProfile(profileForm);
      setIsEditing(false);
    } catch (err) {
      console.error('Profile update failed:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await onChangePassword(passwordForm);
      setPasswordForm({ oldPassword: '', password: '', confirmPassword: '' });
    } catch (err) {
      console.error('Password change failed:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingAvatar(true);
      await onUploadAvatar(file);
    } catch (err) {
      console.error('Avatar upload failed:', err);
    } finally {
      setUploadingAvatar(false);
    }
  };

  if (loading) {
    return (
      <div className="user-profile animate-pulse">
        <div className="h-8 bg-gray-200 rounded mb-6 w-1/3"></div>
        <div className="h-64 bg-gray-200 rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="user-profile max-w-4xl mx-auto">
      <p className="kicker mb-2">My Account</p>
      <h1 className="text-2xl font-display text-ink mb-6">Profile Settings</h1>

      {error && (
        <div className="bg-red-50 border-2 border-red-500 rounded-xl p-4 mb-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-xl border-2 border-ink">
        {/* Tabs */}
        <div className="border-b-2 border-ink">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-4 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'profile'
                  ? ''
                  : 'border-transparent text-secondary-400 hover:text-ink'
              }`}
              style={activeTab === 'profile' ? { borderBottomColor: colors.primary, color: colors.primary } : undefined}
            >
              Profile Information
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`py-4 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'security'
                  ? ''
                  : 'border-transparent text-secondary-400 hover:text-ink'
              }`}
              style={activeTab === 'security' ? { borderBottomColor: colors.primary, color: colors.primary } : undefined}
            >
              Security
            </button>
          </nav>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="p-6">
            {/* Avatar Section */}
            <div className="flex items-center space-x-6 mb-8">
              <div className="relative">
                {user?.avatar ? (
                  <Image
                    src={user.avatar}
                    alt="Profile"
                    width={80}
                    height={80}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: addAlpha(colors.primary, 0.1) }}>
                    <span className="font-semibold text-2xl" style={{ color: colors.primary }}>
                      {user?.name?.charAt(0) || '👤'}
                    </span>
                  </div>
                )}
                {uploadingAvatar && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-lg font-display text-ink">{user?.name || 'User'}</h3>
                <p className="text-sm text-secondary-400">{user?.email || user?.phone}</p>
                <label className="mt-2 inline-block bg-white border-2 border-ink rounded-full px-4 py-2 text-sm font-bold text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer">
                  Change Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="sr-only"
                    disabled={uploadingAvatar}
                  />
                </label>
              </div>
            </div>

            {/* Profile Form */}
            <form onSubmit={handleProfileSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={profileForm.firstName}
                    onChange={(e) => setProfileForm({ ...profileForm, firstName: e.target.value })}
                    disabled={!isEditing}
                    required
                    className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta disabled:bg-cream"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={profileForm.lastName}
                    onChange={(e) => setProfileForm({ ...profileForm, lastName: e.target.value })}
                    disabled={!isEditing}
                    required
                    className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta disabled:bg-cream"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta disabled:bg-cream"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta disabled:bg-cream"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Gender
                  </label>
                  <select
                    value={profileForm.gender}
                    onChange={(e) => setProfileForm({ ...profileForm, gender: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta disabled:bg-cream"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

              </div>

              <div className="flex justify-end space-x-4 mt-8">
                {isEditing ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-2.5 border-2 border-ink text-ink font-bold rounded-full hover:bg-ink hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-2.5 text-white font-bold rounded-full transition-opacity hover:opacity-90 disabled:opacity-50"
                      style={{ backgroundColor: colors.primary }}
                    >
                      {submitting ? 'Saving...' : 'Save Changes'}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-2.5 text-white font-bold rounded-full transition-opacity hover:opacity-90"
                    style={{ backgroundColor: colors.primary }}
                  >
                    Edit Profile
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="p-6">
            <h3 className="text-lg font-display text-ink mb-6">Change Password</h3>
            <form onSubmit={handlePasswordSubmit} className="max-w-md">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={passwordForm.oldPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={passwordForm.password}
                    onChange={(e) => setPasswordForm({ ...passwordForm, password: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 px-6 py-2.5 text-white font-bold rounded-full transition-opacity hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: colors.primary }}
              >
                {submitting ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;