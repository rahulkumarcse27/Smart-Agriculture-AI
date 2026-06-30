"use client";

import { useEffect, useState } from "react";
import { User, Shield, Bell, Bot, Palette } from "lucide-react";
import { translations } from "@/lib/translations";
import { useAppearance } from "@/components/providers/appearance-provider";
export default function SettingsPage() {
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [theme, setTheme] = useState("light");
  const [activeTab, setActiveTab] = useState("account");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [aiLevel, setAiLevel] = useState("Basic");
  const [language, setLanguage] = useState("English");
  const [predictionMode, setPredictionMode] = useState("Balanced");
  const t = translations[language as keyof typeof translations];
  const {
    accentColor,
    setAccentColor,
    fontSize,
    setFontSize,
    layout,
    setLayout,
  } = useAppearance();
  const saveAppearance = () => {
    const updatedUser = {
      ...user,
      accentColor,
      fontSize,
      layout,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);

    alert("Appearance settings saved successfully!");
  };

  const saveProfile = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/update-profile/${email}?name=${encodeURIComponent(name)}&phone=&location=&farm_name=&acres=`,
        {
          method: "PUT",
        },
      );

      const data = await response.json();

      const updatedUser = {
        ...user,
        name,
        email,
        profileImage,
        theme,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      localStorage.setItem("language", language);
      alert(data.message);
    } catch (error) {
      console.error(error);
      alert("Failed to update profile");
    }
  };
  const toggleTwoFactor = () => {
    setTwoFactorEnabled((prev) => !prev);
  };
  const saveAISettings = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/update-ai-preferences",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            ai_level: aiLevel,
            language,
            prediction_mode: predictionMode,
          }),
        },
      );

      const data = await response.json();
      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        const updatedUser = JSON.parse(savedUser);

        updatedUser.language = language;
        updatedUser.ai_level = aiLevel;
        updatedUser.prediction_mode = predictionMode;

        localStorage.setItem("user", JSON.stringify(updatedUser));
      }

      alert(data.message);
    } catch (error) {
      console.error(error);
      alert("Failed to save AI settings");
    }
  };
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      const parsedUser = JSON.parse(savedUser);

      setUser(parsedUser);
      setName(parsedUser.name || "");
      setEmail(parsedUser.email || "");
      setProfileImage(parsedUser.profileImage || "");
      setTheme(parsedUser.theme || "light");
      setTwoFactorEnabled(parsedUser.twoFactorEnabled || false);
      setAccentColor(parsedUser.accentColor || "Green");
      setFontSize(parsedUser.fontSize || "Small");
      setLayout(parsedUser.layout || "Default");
      fetch(`http://127.0.0.1:8000/profile/${parsedUser.email}`)
        .then((res) => res.json())
        .then((data) => {
          setAiLevel(data.ai_level || "Basic");
          setLanguage(data.language || "English");
          setPredictionMode(data.prediction_mode || "Balanced");
        })
        .catch((err) => console.log(err));
    }
  }, []);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold text-white">{t.settings}</h1>
          <p className="mt-2 text-slate-400">
            Manage your AgriSense account and platform preferences
          </p>
        </div>

        <button
          onClick={saveProfile}
          className="rounded-xl bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700"
        >
          {t.saveChanges}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT MENU */}
        <div className="lg:col-span-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-4">
            <div className="space-y-3">
              <button
                onClick={() => setActiveTab("account")}
                className={`flex w-full items-center gap-3 rounded-2xl p-4 text-left ${
                  activeTab === "account"
                    ? "bg-green-500/20 text-green-400"
                    : "hover:bg-slate-800"
                }`}
              >
                <User size={18} />
                {t.account}
              </button>

              <button
                onClick={() => setActiveTab("security")}
                className={`flex w-full items-center gap-3 rounded-2xl p-4 text-left ${
                  activeTab === "security"
                    ? "bg-green-500/20 text-green-400"
                    : "hover:bg-slate-800"
                }`}
              >
                <Shield size={18} />
                {t.security}
              </button>

              <button
                onClick={() => setActiveTab("notifications")}
                className={`flex w-full items-center gap-3 rounded-2xl p-4 text-left ${
                  activeTab === "notifications"
                    ? "bg-green-500/20 text-green-400"
                    : "hover:bg-slate-800"
                }`}
              >
                <Bell size={18} />
                {t.notifications}
              </button>

              <button
                onClick={() => setActiveTab("ai")}
                className={`flex w-full items-center gap-3 rounded-2xl p-4 text-left ${
                  activeTab === "ai"
                    ? "bg-green-500/20 text-green-400"
                    : "hover:bg-slate-800"
                }`}
              >
                <Bot size={18} />
                {t.aiPreferences}
              </button>

              <button
                onClick={() => setActiveTab("appearance")}
                className={`flex w-full items-center gap-3 rounded-2xl p-4 text-left ${
                  activeTab === "appearance"
                    ? "bg-green-500/20 text-green-400"
                    : "hover:bg-slate-800"
                }`}
              >
                <Palette size={18} />
                {t.appearance}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:col-span-9">
          {activeTab === "account" && (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold">{t.accountSettings}</h2>

                  <p className="mt-2 text-slate-400">{t.manageAccount}</p>
                </div>
              </div>

              <h3 className="mb-6 mt-8 text-xl font-semibold">
                P{t.profileInformation}
              </h3>

              <div className="mb-8 flex items-center gap-6">
                <img
                  src={profileImage || "/farmer-avatar.png"}
                  alt="Profile"
                  className="h-24 w-24 rounded-full border-4 border-green-500 object-cover"
                />

                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file) {
                        setProfileImage(URL.createObjectURL(file));
                      }
                    }}
                  />

                  <p className="mt-2 text-sm text-slate-400">
                    JPG, PNG or WEBP. Max size 2MB.
                  </p>
                </div>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    {t.fullName}
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    {t.email}
                  </label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    {t.farmName}
                  </label>
                  <input
                    placeholder="AgriSense Farm"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    {t.phone}
                  </label>
                  <input
                    placeholder="+91 9876543210"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    {t.location}
                  </label>
                  <input
                    placeholder="Punjab, India"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    {t.primaryCrop}
                  </label>
                  <select className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3">
                    <option>Wheat</option>
                    <option>Rice</option>
                    <option>Maize</option>
                    <option>Cotton</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Farm Size
                  </label>

                  <input
                    placeholder="12.5 Acres"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Soil Type
                  </label>

                  <select className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3">
                    <option>Loamy</option>
                    <option>Clay</option>
                    <option>Sandy</option>
                    <option>Silty</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Irrigation Type
                  </label>

                  <select className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3">
                    <option>Drip Irrigation</option>
                    <option>Sprinkler</option>
                    <option>Flood Irrigation</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <h3 className="mt-6 mb-4 text-xl font-semibold">
                    Preferences
                  </h3>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Language
                  </label>

                  <select className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3">
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Punjabi">Punjabi</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Timezone
                  </label>

                  <select className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3">
                    <option>(GMT+05:30) Asia/Kolkata</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Date Format
                  </label>

                  <select className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3">
                    <option>DD MMM YYYY</option>
                    <option>MM/DD/YYYY</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Units
                  </label>

                  <select className="w-full rounded-xl border border-slate-700 bg-slate-900/50 p-3">
                    <option>Metric (°C, ha, mm)</option>
                    <option>Imperial (°F, acre, in)</option>
                  </select>
                </div>
                <div className="mt-10 grid gap-4 md:grid-cols-4">
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                    <p className="text-sm text-slate-400">Member Since</p>
                    <h4 className="mt-2 font-semibold">14 March 2024</h4>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                    <p className="text-sm text-slate-400">Last Login</p>
                    <h4 className="mt-2 font-semibold">Today, 10:24 AM</h4>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                    <p className="text-sm text-slate-400">Account Status</p>
                    <h4 className="mt-2 font-semibold text-green-400">
                      Active
                    </h4>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                    <p className="text-sm text-slate-400">Plan</p>
                    <h4 className="mt-2 font-semibold">Pro Plan</h4>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === "security" && (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
              <h2 className="text-3xl font-bold">Security & Privacy</h2>

              <p className="mt-2 text-slate-400">
                Manage your password and account security.
              </p>

              <div className="mt-8 space-y-6">
                <div className="rounded-xl border border-slate-700 p-5">
                  <h3 className="text-xl font-semibold">
                    Two Factor Authentication
                  </h3>

                  <p className="mt-2 text-slate-400">
                    Add an extra layer of security.
                  </p>

                  <button
                    onClick={toggleTwoFactor}
                    className={`mt-5 rounded-xl px-6 py-3 text-white ${
                      twoFactorEnabled ? "bg-red-600" : "bg-blue-600"
                    }`}
                  >
                    {twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}
                  </button>
                </div>
              </div>
            </div>
          )}
          {activeTab === "notifications" && (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
              <h2 className="text-3xl font-bold">Notifications</h2>

              <p className="mt-2 text-slate-400">
                Manage all notification preferences.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-center justify-between rounded-xl border border-slate-700 p-5">
                  <div>
                    <h3 className="font-semibold">Email Notifications</h3>
                    <p className="text-sm text-slate-400">
                      Receive updates via email.
                    </p>
                  </div>

                  <input type="checkbox" defaultChecked />
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-700 p-5">
                  <div>
                    <h3 className="font-semibold">Weather Alerts</h3>
                    <p className="text-sm text-slate-400">
                      Get severe weather notifications.
                    </p>
                  </div>

                  <input type="checkbox" defaultChecked />
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-700 p-5">
                  <div>
                    <h3 className="font-semibold">Disease Alerts</h3>
                    <p className="text-sm text-slate-400">
                      Notify when disease risk is high.
                    </p>
                  </div>

                  <input type="checkbox" defaultChecked />
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-700 p-5">
                  <div>
                    <h3 className="font-semibold">Market Price Alerts</h3>
                    <p className="text-sm text-slate-400">
                      Notify when crop prices change.
                    </p>
                  </div>

                  <input type="checkbox" defaultChecked />
                </div>
              </div>
            </div>
          )}
          {activeTab === "ai" && (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
              <h2 className="text-3xl font-bold">AI Preferences</h2>

              <p className="mt-2 text-slate-400">
                Configure how AI assists you.
              </p>

              <div className="mt-8 grid gap-6">
                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    AI Recommendation Level
                  </label>

                  <select
                    value={aiLevel}
                    onChange={(e) => setAiLevel(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    <option value="Basic">Basic</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Preferred Language
                  </label>

                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Punjabi">Punjabi</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    AI Prediction Mode
                  </label>

                  <select
                    value={predictionMode}
                    onChange={(e) => setPredictionMode(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    <option value="Balanced">Balanced</option>
                    <option value="Fast">Fast</option>
                    <option value="High Accuracy">High Accuracy</option>
                  </select>
                </div>

                <button
                  onClick={saveAISettings}
                  className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
                >
                  Save AI Settings
                </button>
              </div>
            </div>
          )}
          {activeTab === "appearance" && (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
              <h2 className="text-3xl font-bold">{t.appearance}</h2>

              <p className="mt-2 text-slate-400">{t.customizeAppearance}</p>

              <div className="mt-8 space-y-6">
                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    {t.accentColor}
                  </label>

                  <select
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    <option value="Green">{t.green}</option>
                    <option value="Blue">{t.blue}</option>
                    <option value="Purple">{t.purple}</option>
                    <option value="Orange">{t.orange}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    {t.fontSize}
                  </label>

                  <select
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    <option value="Small">{t.small}</option>
                    <option value="Medium">{t.medium}</option>
                    <option value="Large">{t.large}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    {t.layout}
                  </label>

                  <select
                    value={layout}
                    onChange={(e) => setLayout(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3"
                  >
                    <option value="Default">{t.default}</option>
                    <option value="Compact">{t.compact}</option>
                    <option value="Comfortable">{t.comfortable}</option>
                  </select>
                </div>

                <button
                  onClick={saveAppearance}
                  className="rounded-xl bg-green-600 px-6 py-3 text-white"
                >
                  {t.saveAppearance}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
