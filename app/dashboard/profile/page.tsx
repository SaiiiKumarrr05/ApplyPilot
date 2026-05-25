"use client";

import { useEffect, useState } from "react";
import { Loader2, Save, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";

type ProfileForm = {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  cgpa: string;
  skills: string;
};

const EMPTY: ProfileForm = {
  name: "", email: "", phone: "", linkedin: "",
  github: "", portfolio: "", cgpa: "", skills: "",
};

export default function ProfilePage() {
  const [form, setForm] = useState<ProfileForm>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    async function fetchProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();
      if (data) {
        setForm({
          name: data.name ?? "",
          email: data.email ?? user.email ?? "",
          phone: data.phone ?? "",
          linkedin: data.linkedin ?? "",
          github: data.github ?? "",
          portfolio: data.portfolio ?? "",
          cgpa: data.cgpa ?? "",
          skills: data.skills ?? "",
        });
      } else {
        setForm((f) => ({ ...f, email: user.email ?? "" }));
      }
      setLoading(false);
    }
    fetchProfile();
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from("profiles").upsert({
      user_id: user.id,
      ...form,
      updated_at: new Date().toISOString(),
    }, { onConflict: "user_id" });

    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const update = (field: keyof ProfileForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full py-32">
        <Loader2 className="w-5 h-5 animate-spin text-neutral-400" />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Profile</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
          This data is used by the Chrome extension to autofill applications
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Personal */}
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6">
          <h2 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-4">
            Personal info
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" placeholder="Saikumar" value={form.name} onChange={update("name")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={update("email")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" placeholder="+91 9999999999" value={form.phone} onChange={update("phone")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cgpa">CGPA</Label>
              <Input id="cgpa" placeholder="8.5" value={form.cgpa} onChange={update("cgpa")} />
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6">
          <h2 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-4">
            Links
          </h2>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="linkedin">LinkedIn</Label>
              <Input id="linkedin" placeholder="https://linkedin.com/in/username" value={form.linkedin} onChange={update("linkedin")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="github">GitHub</Label>
              <Input id="github" placeholder="https://github.com/username" value={form.github} onChange={update("github")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="portfolio">Portfolio</Label>
              <Input id="portfolio" placeholder="https://yoursite.com" value={form.portfolio} onChange={update("portfolio")} />
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6">
          <h2 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">
            Skills
          </h2>
          <p className="text-xs text-neutral-400 mb-4">Comma separated — e.g. Python, React, Machine Learning</p>
          <Textarea
            id="skills"
            placeholder="Python, TypeScript, React, Next.js, Machine Learning..."
            value={form.skills}
            onChange={update("skills")}
            className="min-h-[100px]"
          />
        </div>

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : saved ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saved ? "Saved!" : "Save profile"}
          </Button>
          {saved && (
            <p className="text-sm text-emerald-600 dark:text-emerald-400">
              Profile updated successfully
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
