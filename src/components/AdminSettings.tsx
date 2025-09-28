import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

const AdminSettings = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("currentUser");
      if (saved) {
        const parsed = JSON.parse(saved);
        setCurrentUser(parsed);
        (parsed as any)._originalEmail = parsed.email;
        setForm({
          name: parsed.name || "",
          email: parsed.email || "",
          phone: parsed.phone || "",
          avatar: parsed.avatar || "",
        });
      }
    } catch (e) {
      console.error("Failed to load currentUser", e);
    }
  }, []);

  const validateField = (key: string, value: string) => {
    let message = "";
    if (key === "name") {
      if (!value.trim()) message = "Name is required";
      else if (value.trim().length < 2) message = "Name must be at least 2 characters";
    }
    if (key === "email") {
      if (!value.trim()) message = "Email is required";
      else if (!/^\S+@\S+\.[\w-]+$/.test(value)) message = "Enter a valid email address";
    }
    if (key === "phone" && value.trim()) {
      if (!/^[0-9+\-()\s]{7,20}$/.test(value)) message = "Enter a valid phone number";
    }
    setErrors((prev) => ({ ...prev, [key]: message }));
  };

  const validateAll = () => {
    const next: Record<string, string> = {
      name: (!form.name.trim() ? "Name is required" : form.name.trim().length < 2 ? "Name must be at least 2 characters" : ""),
      email: (!form.email.trim() ? "Email is required" : !/^\S+@\S+\.[\w-]+$/.test(form.email) ? "Enter a valid email address" : ""),
      phone: (form.phone.trim() && !/^[0-9+\-()\s]{7,20}$/.test(form.phone) ? "Enter a valid phone number" : ""),
    };
    setErrors(next);
    return Object.values(next).every((m) => !m);
  };

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    validateField(key, value);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      handleChange("avatar", String(reader.result));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!currentUser) return;
    if (!validateAll()) {
      toast.error("Please fix the errors in the form.");
      return;
    }
    const updated = { ...currentUser, ...form };
    localStorage.setItem("currentUser", JSON.stringify(updated));
    setCurrentUser(updated);
    toast.success("Profile updated successfully.");
    window.dispatchEvent(new Event("userUpdated"));
    window.dispatchEvent(new Event('dataChanged'));
    window.dispatchEvent(new CustomEvent("navigate", { detail: "profile" }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Update your admin profile details and avatar</p>
        </div>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={form.avatar} />
              <AvatarFallback>{form.name?.charAt(0) || "A"}</AvatarFallback>
            </Avatar>
            <div>
              <Label htmlFor="avatar">Change Avatar</Label>
              <Input id="avatar" type="file" accept="image/*" onChange={handleAvatarChange} />
              <p className="text-xs text-muted-foreground mt-1">PNG/JPG, recommended square image</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={form.name} onChange={(e) => handleChange("name", e.target.value)} onBlur={(e) => validateField("name", e.target.value)} aria-invalid={!!errors.name} className={errors.name ? "border-destructive" : undefined} />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} onBlur={(e) => validateField("email", e.target.value)} aria-invalid={!!errors.email} className={errors.email ? "border-destructive" : undefined} />
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} onBlur={(e) => validateField("phone", e.target.value)} aria-invalid={!!errors.phone} className={errors.phone ? "border-destructive" : undefined} />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSettings;
