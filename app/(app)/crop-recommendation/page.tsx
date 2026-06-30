"use client";

import { useState } from "react";
import { Leaf, Sparkles, TrendingUp } from "lucide-react";

import { PageHeader } from "@/components/page-header";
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
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CropRecommendationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [cropData, setCropData] = useState<any>(null);
  const [formData, setFormData] = useState({
    nitrogen: 90,
    phosphorus: 42,
    potassium: 43,
    ph: 6.5,
    temperature: 26,
    rainfall: 210,
    soil: "loamy",
  });
  const getRecommendation = async () => {
    try {
      setCropData(null);
      setSubmitted(false);

      const response = await fetch(
        "http://127.0.0.1:8000/crop-recommendation",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      console.log("API DATA:", data);

      setCropData(data);
      setSubmitted(true);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <PageHeader
        title="Crop Recommendation"
        description="Find the best crops to grow based on your soil and climate."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Soil & Climate</CardTitle>
            <CardDescription>Enter your field conditions</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="nitrogen">Nitrogen (N)</FieldLabel>
                  <Input
                    id="nitrogen"
                    type="number"
                    value={formData.nitrogen}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        nitrogen: Number(e.target.value),
                      })
                    }
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="phosphorus">Phosphorus (P)</FieldLabel>
                  <Input
                    id="phosphorus"
                    type="number"
                    value={formData.phosphorus}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phosphorus: Number(e.target.value),
                      })
                    }
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="potassium">Potassium (K)</FieldLabel>
                  <Input
                    id="potassium"
                    type="number"
                    value={formData.potassium}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        potassium: Number(e.target.value),
                      })
                    }
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="ph">Soil pH</FieldLabel>
                  <Input
                    id="ph"
                    type="number"
                    step="0.1"
                    value={formData.ph}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        ph: Number(e.target.value),
                      })
                    }
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="temp">Temp (°C)</FieldLabel>
                  <Input
                    id="temp"
                    type="number"
                    value={formData.temperature}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        temperature: Number(e.target.value),
                      })
                    }
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="rainfall">Rainfall (mm)</FieldLabel>
                  <Input
                    id="rainfall"
                    type="number"
                    value={formData.rainfall}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        rainfall: Number(e.target.value),
                      })
                    }
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="soil">Soil Type</FieldLabel>
                <Select
                  value={formData.soil}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      soil: value || "loamy",
                    })
                  }
                >
                  <SelectTrigger id="soil">
                    <SelectValue placeholder="Select soil type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="loamy">Loamy</SelectItem>
                      <SelectItem value="clay">Clay</SelectItem>
                      <SelectItem value="sandy">Sandy</SelectItem>
                      <SelectItem value="silt">Silt</SelectItem>
                      <SelectItem value="black">Black Cotton</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={getRecommendation}>
              <Sparkles data-icon="inline-start" />
              Get Recommendations
            </Button>
          </CardFooter>
        </Card>

        <div className="flex flex-col gap-4 lg:col-span-2">
          {submitted && cropData ? (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Top Crop Recommendations</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {cropData.recommendations?.map(
                      (item: any, index: number) => (
                        <div key={index} className="rounded-lg border p-4">
                          <div className="flex justify-between">
                            <h3 className="font-bold text-green-500">
                              {item.crop}
                            </h3>

                            <span>{item.confidence}%</span>
                          </div>

                          <Progress value={item.confidence} className="mt-2" />
                          <div className="mt-2 text-sm text-muted-foreground">
                            <p>Expected Yield: {item.yield}</p>

                            <p>Market Price: {item.market_price}</p>
                          </div>
                        </div>
                      ),
                    )}

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-lg bg-muted p-3">
                        <p className="text-sm text-muted-foreground">Season</p>
                        <p className="font-semibold">{cropData.season}</p>
                      </div>

                      <div className="rounded-lg bg-muted p-3">
                        <p className="text-sm text-muted-foreground">Soil</p>
                        <p className="font-semibold">{cropData.soil}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : null}

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="size-4 text-primary" />
                <CardTitle>Why these crops?</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {cropData?.reason || "No recommendation reason available"}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
