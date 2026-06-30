"use client";

import { MapPin, Mail, Phone, Sprout, Tractor } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect, useState } from "react";

const stats = [
  { label: "Total Fields", value: "24" },
  { label: "Acres Managed", value: "312" },
  { label: "Active Crops", value: "8" },
  { label: "Scans Run", value: "1,204" },
];

const preferences = [
  {
    title: "Disease alerts",
    desc: "Notify when AI detects crop disease risk.",
  },
  { title: "Weather warnings", desc: "Severe weather and rainfall alerts." },
  { title: "Irrigation reminders", desc: "Low soil moisture notifications." },
  { title: "Weekly reports", desc: "Email a summary every Monday." },
];

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoUrl, setPhotoUrl] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [farmName, setFarmName] = useState("");
  const [acres, setAcres] = useState("");
  const [email, setEmail] = useState("");
  console.log("PROFILE =", profile);

  const uploadPhoto = async () => {
    try {
      if (!photo) {
        alert("Please select a photo");
        return;
      }

      const formData = new FormData();
      formData.append("file", photo);

      const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

      const response = await fetch(
        `http://127.0.0.1:8000/upload-photo/${currentUser.email}`,
        {
          method: "POST",
          body: formData,
        },
      );

      const result = await response.json();

      setPhotoUrl(result.photo_url);

      alert(result.message);
    } catch (error) {
      console.error("UPLOAD ERROR:", error);
      alert("Upload Failed");
    }
  };

  // ✅ YAHAN PASTE KARO
  const saveProfile = async () => {
    const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

    const response = await fetch(
      `http://127.0.0.1:8000/update-profile/${currentUser.email}?name=${name}&phone=${phone}&location=${location}&farm_name=${farmName}&acres=${acres}`,
      {
        method: "PUT",
      },
    );

    const result = await response.json();

    alert(result.message);
  };
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    fetch(`http://127.0.0.1:8000/profile/${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("PROFILE DATA:", data);

        setProfile(data);
        setPhotoUrl(data?.photo || "");
        setName(data.name || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
        setLocation(data.location || "");
        setFarmName(data.farm_name || "");
        setAcres(data.acres || "");
      });
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);
  return (
    <>
      <PageHeader
        title="Profile"
        description="Manage your account, farm details and preferences."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardContent className="flex flex-col items-center gap-4 pt-6 text-center">
            <Avatar className="size-24">
              <AvatarImage
                src={profile?.photo || photoUrl || "/farmer-avatar.png"}
                alt="User"
              />
              <AvatarFallback>RK</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold">
                {profile?.name || user?.user || "Guest"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {user?.role || "user"}
              </p>
              <Badge variant="secondary" className="mt-1 gap-1">
                <Tractor className="size-3" />
                Premium Member
              </Badge>
            </div>
            <Separator />
            <div className="flex w-full flex-col gap-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="size-4" />
                <span>{profile?.email}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="size-4" />
                <span>{profile?.phone || "No Phone"}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-4" />
                <span>{profile?.location || "No Location"}</span>
              </div>
            </div>
            <div className="w-full space-y-2">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setPhoto(e.target.files?.[0] || null)}
              />

              <Button
                variant="outline"
                className="w-full"
                onClick={uploadPhoto}
              >
                Upload Photo
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6 lg:col-span-2">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <Card key={s.label}>
                <CardContent className="flex flex-col items-center gap-1 py-4 text-center">
                  <span className="text-xl font-semibold">{s.value}</span>
                  <span className="text-xs text-muted-foreground">
                    {s.label}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Activity Summary</CardTitle>
              <CardDescription>Recent farming activity</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Total Disease Scans</span>
                  <span className="font-bold text-green-400">124</span>
                </div>

                <div className="flex justify-between">
                  <span>Reports Downloaded</span>
                  <span className="font-bold text-blue-400">48</span>
                </div>

                <div className="flex justify-between">
                  <span>Diseases Detected</span>
                  <span className="font-bold text-red-400">12</span>
                </div>

                <div className="flex justify-between">
                  <span>Healthy Plants</span>
                  <span className="font-bold text-green-400">89%</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>AI Farmer Score</CardTitle>
              <CardDescription>Overall farming performance</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="h-4 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full bg-green-500" style={{ width: "91%" }} />
              </div>

              <p className="mt-4 text-3xl font-bold text-green-400">91 / 100</p>

              <p className="text-slate-400">Excellent farm management</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>Farming milestones unlocked</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex flex-wrap gap-3">
                <div className="rounded-full bg-green-500/20 px-4 py-2 text-green-400">
                  🌱 Smart Farmer
                </div>

                <div className="rounded-full bg-blue-500/20 px-4 py-2 text-blue-400">
                  🚜 1000+ Scans
                </div>

                <div className="rounded-full bg-yellow-500/20 px-4 py-2 text-yellow-400">
                  🏆 Yield Expert
                </div>

                <div className="rounded-full bg-purple-500/20 px-4 py-2 text-purple-400">
                  📈 Data Driven
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent Disease Scans</CardTitle>
              <CardDescription>Latest crop health analyses</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="py-3 text-left">Date</th>
                      <th className="py-3 text-left">Crop</th>
                      <th className="py-3 text-left">Disease</th>
                      <th className="py-3 text-left">Confidence</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr className="border-b border-slate-800">
                      <td className="py-3">20 Jun 2026</td>
                      <td>Wheat</td>
                      <td className="text-green-400">Healthy</td>
                      <td>98%</td>
                    </tr>

                    <tr className="border-b border-slate-800">
                      <td className="py-3">18 Jun 2026</td>
                      <td>Rice</td>
                      <td className="text-red-400">Leaf Blast</td>
                      <td>94%</td>
                    </tr>

                    <tr>
                      <td className="py-3">15 Jun 2026</td>
                      <td>Cotton</td>
                      <td className="text-yellow-400">Early Warning</td>
                      <td>89%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>Recently downloaded reports</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-slate-800/40 p-3">
                  <span>Disease Report - Wheat</span>
                  <span className="text-green-400">PDF</span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800/40 p-3">
                  <span>Yield Prediction Report</span>
                  <span className="text-blue-400">PDF</span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800/40 p-3">
                  <span>Crop Recommendation Report</span>
                  <span className="text-yellow-400">PDF</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Security Status</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Password Strength</span>
                  <span className="text-green-400 font-bold">Strong</span>
                </div>

                <div className="flex justify-between">
                  <span>Email Verified</span>
                  <span className="text-green-400 font-bold">Yes</span>
                </div>

                <div className="flex justify-between">
                  <span>2FA Status</span>
                  <span className="text-yellow-400 font-bold">Disabled</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Subscription</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Plan</span>
                  <span className="font-bold text-green-400">Premium</span>
                </div>

                <div className="flex justify-between">
                  <span>Storage Used</span>
                  <span>4.2 GB / 10 GB</span>
                </div>

                <div className="flex justify-between">
                  <span>Reports Generated</span>
                  <span>128</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="details">
            <TabsList>
              <TabsTrigger value="details">Farm Details</TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
            </TabsList>

            <TabsContent value="details">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sprout className="size-4 text-primary" />
                    <CardTitle>Farm Information</CardTitle>
                  </div>
                  <CardDescription>
                    Update your farm and contact details
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <FieldGroup>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field>
                        <FieldLabel htmlFor="name">Full Name</FieldLabel>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="farm">Farm Name</FieldLabel>
                        <Input
                          id="farm"
                          value={farmName}
                          onChange={(e) => setFarmName(e.target.value)}
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="email">Email</FieldLabel>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="phone">Phone</FieldLabel>
                        <Input
                          id="phone"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="location">Location</FieldLabel>
                        <Input
                          id="location"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="acres">Total Acres</FieldLabel>
                        <Input
                          id="acres"
                          value={acres}
                          onChange={(e) => setAcres(e.target.value)}
                        />
                      </Field>
                    </div>
                  </FieldGroup>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button onClick={saveProfile}>Save Changes</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="preferences">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>
                    Choose what updates you receive
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-1">
                  {preferences.map((p, i) => (
                    <div key={p.title}>
                      <div className="flex items-center justify-between gap-4 py-3">
                        <div className="flex flex-col gap-0.5">
                          <p className="text-sm font-medium">{p.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {p.desc}
                          </p>
                        </div>
                        <Switch defaultChecked={i < 3} />
                      </div>
                      {i < preferences.length - 1 ? <Separator /> : null}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
