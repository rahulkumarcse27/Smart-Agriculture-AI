"use client";

import { useState, useEffect } from "react";
import { Bug, CheckCircle2, ImageIcon, ScanLine, Upload } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DiseaseDetectionPage() {
  const [scanned, setScanned] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [recentScans, setRecentScans] = useState<any[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/history")
      .then((res) => res.json())
      .then((data) => setRecentScans(data))
      .catch((err) => console.log(err));
  }, []);
  const riskLevel =
    result?.confidence >= 95
      ? "Critical"
      : result?.confidence >= 85
        ? "High"
        : result?.confidence >= 70
          ? "Medium"
          : "Low";
  const analyzeImage = async () => {
    try {
      if (!file) {
        alert("Please select an image");
        return;
      }

      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      console.log(data);

      setResult(data);
      setScanned(true);

      const historyRes = await fetch("http://127.0.0.1:8000/history");

      const historyData = await historyRes.json();

      setRecentScans(historyData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <PageHeader
        title="Disease Detection"
        description="Upload a leaf or crop image to identify diseases with AI."
      >
        <Button variant="outline">View History</Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upload Image</CardTitle>
            <CardDescription>Supported: JPG, PNG up to 10MB</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/40 p-10 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ImageIcon className="size-6" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">
                  Drag & drop your crop image
                </p>
                <p className="text-xs text-muted-foreground">
                  or click to browse files
                </p>
              </div>
              <>
                <input
                  type="file"
                  accept="image/*"
                  id="fileUpload"
                  hidden
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      const selectedFile = e.target.files?.[0];

                      if (selectedFile) {
                        setFile(selectedFile);
                        setImagePreview(URL.createObjectURL(selectedFile));
                      }
                    }
                  }}
                />

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => document.getElementById("fileUpload")?.click()}
                >
                  <Upload data-icon="inline-start" />
                  Browse
                </Button>

                {file && (
                  <p className="text-sm text-green-600">
                    Selected: {file.name}
                    {imagePreview && (
                      <img
                        src={imagePreview}
                        alt="Leaf Preview"
                        className="mt-3 h-48 w-full rounded-lg object-cover border"
                      />
                    )}
                  </p>
                )}
              </>
              {result && (
                <div className="mt-2 text-lg font-bold text-green-600">
                  Disease: {result?.disease?.replaceAll("_", " ")}
                </div>
              )}
            </div>
            <Button
              onClick={analyzeImage}
              disabled={loading}
              className="w-full"
            >
              <ScanLine data-icon="inline-start" />
              {loading ? "Analyzing..." : "Analyze Image"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Detection Result</CardTitle>
            <CardDescription>AI diagnosis and treatment plan</CardDescription>
          </CardHeader>
          <CardContent>
            {!scanned ? (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-2 text-center text-muted-foreground">
                <ScanLine className="size-8" />
                <p className="text-sm">Run an analysis to see results here.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                      <Bug className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {result?.disease?.replaceAll("_", " ")}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        AI Disease Detection Result
                      </p>
                      <p className="text-xs text-green-600">Status: Infected</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Confidence</span>
                    <span className="font-medium">{result?.confidence}%</span>
                  </div>
                  <div className="mt-3">
                    <p className="text-slate-400">Severity</p>
                    <p className="font-bold text-red-500">{result.severity}%</p>
                  </div>
                  <Progress
                    value={result?.confidence || 0}
                    className={
                      result?.confidence > 90
                        ? "text-red-500"
                        : result?.confidence > 70
                          ? "text-yellow-500"
                          : "text-green-500"
                    }
                  />
                  <div className="mt-2">
                    <Badge
                      className={
                        riskLevel === "Critical"
                          ? "bg-red-700"
                          : riskLevel === "High"
                            ? "bg-red-500"
                            : riskLevel === "Medium"
                              ? "bg-yellow-500 text-black"
                              : "bg-green-600"
                      }
                    >
                      {result?.disease?.toLowerCase().includes("healthy")
                        ? "Healthy"
                        : `${riskLevel} Risk`}
                    </Badge>
                  </div>
                </div>

                <Separator />
                <div className="rounded-lg border p-4">
                  <h3 className="mb-3 font-semibold">Model Performance</h3>

                  <div className="space-y-2">
                    <p>
                      Training Accuracy:
                      <span className="ml-2 font-bold text-green-600">
                        {result?.train_accuracy}%
                      </span>
                    </p>

                    <p>
                      Validation Accuracy:
                      <span className="ml-2 font-bold text-blue-600">
                        {result?.validation_accuracy}%
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-sm font-medium">Recommended Treatment</p>
                  <ul className="flex flex-col gap-2">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>
                        {result?.treatments?.[0] || "Apply Copper Oxychloride"}
                      </span>
                    </li>
                  </ul>
                </div>
                <Button
                  className="w-full"
                  onClick={() => {
                    const user = JSON.parse(
                      localStorage.getItem("user") || "{}",
                    );

                    window.open(
                      `http://127.0.0.1:8000/download-report/${user.email}`,
                      "_blank",
                    );
                  }}
                >
                  Download Report PDF
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Scans</CardTitle>
          <CardDescription>
            Latest disease detection results across fields
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Scan ID</TableHead>
                <TableHead>Crop</TableHead>
                <TableHead>Diagnosis</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentScans.map((scan) => (
                <TableRow key={scan.id}>
                  <TableCell className="font-medium">{scan.id}</TableCell>

                  <TableCell>{scan.crop}</TableCell>

                  <TableCell>
                    {scan.disease
                      ?.replaceAll("___", " ")
                      ?.replaceAll("__", " ")
                      ?.replaceAll("_", " ")}
                  </TableCell>

                  <TableCell>
                    <span
                      className={
                        scan.confidence > 90
                          ? "text-green-600 font-semibold"
                          : scan.confidence > 70
                            ? "text-yellow-600 font-semibold"
                            : "text-red-600 font-semibold"
                      }
                    >
                      {scan.confidence}%
                    </span>
                  </TableCell>

                  <TableCell>{scan.severity}%</TableCell>

                  <TableCell>
                    <Badge
                      className={
                        scan.confidence >= 95
                          ? "bg-red-700 text-white"
                          : scan.confidence >= 85
                            ? "bg-red-500 text-white"
                            : scan.confidence >= 70
                              ? "bg-yellow-400 text-black"
                              : "bg-green-600 text-white"
                      }
                    >
                      {scan.confidence >= 95
                        ? "Critical Risk"
                        : scan.confidence >= 85
                          ? "High Risk"
                          : scan.confidence >= 70
                            ? "Medium Risk"
                            : "Low Risk"}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right text-muted-foreground">
                    {scan.created_at
                      ? new Date(scan.created_at).toLocaleDateString()
                      : "-"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
