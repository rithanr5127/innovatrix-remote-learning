import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

const StudentSettings = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    semester: "",
    location: "",
    avatar: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("currentUser");
      if (saved) {
        const parsed = JSON.parse(saved);
        setCurrentUser(parsed);
        // Remember original email/id for syncing approvedUsers and userAccounts
        (parsed as any)._originalEmail = parsed.email;
        setForm({
          name: parsed.name || "",
          email: parsed.email || "",
          phone: parsed.phone || "",
          department: parsed.department || "",
          semester: parsed.semester || "",
          location: parsed.location || "",
          avatar: parsed.avatar || "",
        });
      }
    } catch (e) {
      console.error("Failed to load currentUser", e);
    }
  }, []);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    // live-validate changed field
    validateField(key, value);
  };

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
    const draft: Record<string, string> = { ...errors };
    validateField("name", form.name);
    validateField("email", form.email);
    validateField("phone", form.phone);
    // collect latest after validate calls
    const next = {
      ...draft,
      name: (!form.name.trim() ? "Name is required" : form.name.trim().length < 2 ? "Name must be at least 2 characters" : ""),
      email: (!form.email.trim() ? "Email is required" : !/^\S+@\S+\.[\w-]+$/.test(form.email) ? "Enter a valid email address" : ""),
      phone: (form.phone.trim() && !/^[0-9+\-()\s]{7,20}$/.test(form.phone) ? "Enter a valid phone number" : ""),
    };
    setErrors(next);
    // return true if no errors
    return Object.values(next).every((m) => !m);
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
    const updated: any = { ...currentUser, ...form };
    localStorage.setItem("currentUser", JSON.stringify(updated));
    setCurrentUser(updated);
    toast.success("Profile updated successfully.");
    // notify app to refresh user state
    window.dispatchEvent(new Event("userUpdated"));

    // Sync approvedUsers list (if this student has been approved)
    try {
      const raw = localStorage.getItem('approvedUsers');
      const list = raw ? JSON.parse(raw) : [];
      const idx = list.findIndex((u: any) => (u.id && currentUser.id && u.id === currentUser.id) || (u.email === (currentUser as any)._originalEmail && u.type === 'student'));
      if (idx >= 0) {
        list[idx] = {
          ...list[idx],
          name: updated.name,
          email: updated.email,
          avatar: updated.avatar,
          details: {
            ...(list[idx].details || {}),
            phone: updated.phone,
            department: updated.department,
            semester: updated.semester,
            location: updated.location,
            enrollmentDate: updated.enrollmentDate,
          },
        };
        localStorage.setItem('approvedUsers', JSON.stringify(list));
      }
    } catch (e) {
      console.error('Failed to sync approvedUsers for student', e);
    }

    // If email changed, migrate userAccounts key for login
    try {
      if ((currentUser as any)._originalEmail && (currentUser as any)._originalEmail !== updated.email) {
        const rawReg = localStorage.getItem('userAccounts');
        const reg = rawReg ? JSON.parse(rawReg) : {};
        if (reg[(currentUser as any)._originalEmail]) {
          reg[updated.email] = reg[(currentUser as any)._originalEmail];
          delete reg[(currentUser as any)._originalEmail];
          localStorage.setItem('userAccounts', JSON.stringify(reg));
        }
      }
    } catch (e) {
      console.error('Failed to migrate user account on email change');
    }

    // notify others to refresh derived counts/lists
    window.dispatchEvent(new Event('dataChanged'));
    // navigate to profile page for a better UX
    window.dispatchEvent(new CustomEvent("navigate", { detail: "profile" }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Update your profile details and avatar</p>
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
              <AvatarFallback>{form.name?.charAt(0) || "S"}</AvatarFallback>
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
              <Input
                id="name"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                onBlur={(e) => validateField("name", e.target.value)}
                aria-invalid={!!errors.name}
                className={errors.name ? "border-destructive" : undefined}
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                onBlur={(e) => validateField("email", e.target.value)}
                aria-invalid={!!errors.email}
                className={errors.email ? "border-destructive" : undefined}
              />
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                onBlur={(e) => validateField("phone", e.target.value)}
                aria-invalid={!!errors.phone}
                className={errors.phone ? "border-destructive" : undefined}
              />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Input id="department" value={form.department} onChange={(e) => handleChange("department", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="semester">Semester</Label>
              <Input id="semester" value={form.semester} onChange={(e) => handleChange("semester", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" value={form.location} onChange={(e) => handleChange("location", e.target.value)} />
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

export default StudentSettings;
