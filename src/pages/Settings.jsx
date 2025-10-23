import { useState, useEffect } from "react";
import SettingCard from "../components/layout/SettingCard";
import Toggle from "../components/layout/Toggle";
import Button from "../components/layout/ToggleButton";
import Input from "../components/layout/Input";
import { 
  User,
  Palette,
  Bell,
  Globe,
  Sun,
  FileText,
  Calendar,
  RefreshCw,
  Save,
  CheckCircle,
} from "lucide-react";

const SettingsPage = () => {
  // Load & save user settings in localStorage
  const getStoredData = () => {
    const stored = localStorage.getItem("userSettings");
    return stored
      ? JSON.parse(stored)
      : {
          name: "John Producer",
          email: "john@hedamo.com",
          company: "Organic Foods Co.",
          notifications: true,
          emailAlerts: true,
          weeklyReport: false,
          language: "en",
          timezone: "UTC-5",
        };
  };

  const [formData, setFormData] = useState(getStoredData());
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem("userSettings", JSON.stringify(formData));
  }, [formData]);

  const handleSave = () => {
    localStorage.setItem("userSettings", JSON.stringify(formData));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    localStorage.removeItem("userSettings");
    setFormData(getStoredData());
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="py-10 text-center border-b border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 flex justify-center items-center gap-2">
          <span role="img" aria-label="settings">⚙️</span> Settings
        </h1>
        <p className="text-gray-500 text-base">
          Manage your profile, preferences, and system options
        </p>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto p-6 sm:p-8 space-y-8">
        {/* Profile Settings */}
        <SettingCard
          title="Profile Information"
          description="Update your personal and company information"
          icon={User}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              icon={User}
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="mt-4">
            <Input
              label="Company Name"
              placeholder="Your company"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />
          </div>
        </SettingCard>

        {/* Appearance */}
        <SettingCard
          title="Appearance"
          description="Switch between light and dark themes"
          icon={Palette}
        >
          <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 transition-all">
            <div className="flex items-center gap-3">
              <Sun className="w-6 h-6 text-yellow-500" />
              <div>
                <p className="font-medium">Light Mode</p>
                <p className="text-sm text-gray-500">Currently using light theme</p>
              </div>
            </div>
            <Toggle
              enabled={false} // static light mode
              onChange={() => {}}
            />
          </div>
        </SettingCard>

        {/* Notifications */}
        <SettingCard
          title="Notifications"
          description="Manage how you receive updates and alerts"
          icon={Bell}
        >
          <div className="space-y-4">
            {[
              {
                label: "Push Notifications",
                desc: "Receive notifications in the app",
                icon: Bell,
                field: "notifications",
              },
              {
                label: "Email Alerts",
                desc: "Get important updates via email",
                icon: FileText,
                field: "emailAlerts",
              },
              {
                label: "Weekly Report",
                desc: "Receive weekly analytics summary",
                icon: Calendar,
                field: "weeklyReport",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 rounded-lg hover:bg-gray-50 border border-gray-200 gap-3 sm:gap-4 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
                <Toggle
                  enabled={formData[item.field]}
                  onChange={() =>
                    setFormData({
                      ...formData,
                      [item.field]: !formData[item.field],
                    })
                  }
                />
              </div>
            ))}
          </div>
        </SettingCard>

        {/* Preferences */}
        <SettingCard
          title="Preferences"
          description="Customize language and timezone"
          icon={Globe}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Language
              </label>
              <select
                value={formData.language}
                onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                className="w-full px-4 py-3 border rounded-lg bg-white border-gray-300 text-gray-900"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Timezone
              </label>
              <select
                value={formData.timezone}
                onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                className="w-full px-4 py-3 border rounded-lg bg-white border-gray-300 text-gray-900"
              >
                <option value="UTC-8">Pacific Time (UTC-8)</option>
                <option value="UTC-5">Eastern Time (UTC-5)</option>
                <option value="UTC+0">UTC</option>
                <option value="UTC+1">Central European (UTC+1)</option>
              </select>
            </div>
          </div>
        </SettingCard>

        {/* Save / Reset */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-200">
          <Button variant="secondary" icon={RefreshCw} onClick={handleReset}>
            Reset to Defaults
          </Button>

          <div className="flex items-center gap-3">
            {saved && (
              <span className="flex items-center gap-2 text-green-500 animate-fade-in">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Settings saved!</span>
              </span>
            )}
            <Button variant="primary" icon={Save} onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
