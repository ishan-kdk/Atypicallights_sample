import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/settings";

const initialSettings = {
  websiteName: "",
  heroTitle: "",
  heroDescription: "",
  aboutTitle: "",
  aboutDescription: "",
  email: "",
  instagram: "",
  facebook: "",
  youtube: "",
  seoTitle: "",
  seoDescription: "",
};

export default function SettingsPanel({ token }) {
  const [settings, setSettings] = useState(initialSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch(API);

        if (!res.ok) {
          throw new Error("Failed to load settings");
        }

        const data = await res.json();

        setSettings({
          ...initialSettings,
          ...data,
        });
      } catch (error) {
        setNotice(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, []);

  function updateField(key, value) {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  async function saveSettings(e) {
    e.preventDefault();
    setSaving(true);
    setNotice("");

    try {
      const res = await fetch(API, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settings),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to save settings"
        );
      }

      setSettings({
        ...initialSettings,
        ...data,
      });

      setNotice("Settings saved successfully!");
    } catch (error) {
      setNotice(error.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Loading settings...</p>;
  }

  const fields = [
    ["websiteName", "Website name"],
    ["heroTitle", "Hero heading"],
    ["heroDescription", "Hero description"],
    ["aboutTitle", "About heading"],
    ["aboutDescription", "About description"],
    ["email", "Contact email"],
    ["instagram", "Instagram URL"],
    ["facebook", "Facebook URL"],
    ["youtube", "YouTube URL"],
    ["seoTitle", "SEO title"],
    ["seoDescription", "SEO description"],
  ];

  return (
    <section className="admin-content">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTENT</p>
          <h1>Website Settings</h1>
          <p>Manage the content of your website.</p>
        </div>
      </div>

      <div className="admin-panel">
        <form onSubmit={saveSettings}>
          {fields.map(([key, label]) => {
            const isLong =
              key.includes("Description");

            return (
              <div key={key}>
                <label>{label}</label>

                {isLong ? (
                  <textarea
                    rows={4}
                    value={settings[key] || ""}
                    onChange={(e) =>
                      updateField(key, e.target.value)
                    }
                  />
                ) : (
                  <input
                    type={
                      key === "email"
                        ? "email"
                        : "text"
                    }
                    value={settings[key] || ""}
                    onChange={(e) =>
                      updateField(key, e.target.value)
                    }
                  />
                )}
              </div>
            );
          })}

          {notice && (
            <div className="admin-error">
              {notice}
            </div>
          )}

          <button
            className="admin-primary-button"
            type="submit"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save settings"}
          </button>
        </form>
      </div>
    </section>
  );
}