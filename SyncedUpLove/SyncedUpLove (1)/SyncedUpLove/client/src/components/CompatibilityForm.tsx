import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CompatibilityRequest, CompatibilityResponse, compatibilityRequestSchema } from "@shared/schema";
import { useMultiStepForm } from "@/hooks/useMultiStepForm";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

type Props = {
  onCalculationStart: () => void;
  onCalculationComplete: (results: CompatibilityResponse) => void;
};

export default function CompatibilityForm({ onCalculationStart, onCalculationComplete }: Props) {
  const { toast } = useToast();
  const { currentStepIndex, step, steps, next, back, isFirstStep, isLastStep } = useMultiStepForm(3);
  
  // Form state
  const [formData, setFormData] = useState<CompatibilityRequest>({
    person1: {
      name: "",
      gender: "",
      dateOfBirth: "",
      timeOfBirth: "",
      placeOfBirth: ""
    },
    person2: {
      name: "",
      gender: "",
      dateOfBirth: "",
      timeOfBirth: "",
      placeOfBirth: ""
    }
  });

  // Define schemas for each step
  const step1Schema = compatibilityRequestSchema.pick({
    person1: true
  });

  const step2Schema = compatibilityRequestSchema.pick({
    person2: true
  });

  // Create forms for each step
  const form1 = useForm<z.infer<typeof step1Schema>>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      person1: formData.person1
    }
  });
  
  const form2 = useForm<z.infer<typeof step2Schema>>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      person2: formData.person2
    }
  });

  // Calculate mutation
  const calculateMutation = useMutation({
    mutationFn: async (data: CompatibilityRequest) => {
      const response = await apiRequest("POST", "/api/compatibility", data);
      return response.json();
    },
    onSuccess: (data: CompatibilityResponse) => {
      onCalculationComplete(data);
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: `Failed to calculate compatibility: ${error instanceof Error ? error.message : "Unknown error"}`
      });
    }
  });

  // Form submission handlers
  const onSubmitStep1 = (data: z.infer<typeof step1Schema>) => {
    setFormData(prev => ({ ...prev, person1: data.person1 }));
    next();
  };

  const onSubmitStep2 = (data: z.infer<typeof step2Schema>) => {
    setFormData(prev => ({ ...prev, person2: data.person2 }));
    next();
  };

  const handleCalculate = () => {
    onCalculationStart();
    calculateMutation.mutate(formData);
  };

  // Progress indicator
  const getProgressWidth = () => {
    const progressPercentage = ((step - 1) / steps) * 100;
    return `${progressPercentage}%`;
  };

  // Step titles
  const stepTitles = ["Person 1 Details", "Person 2 Details", "Confirmation"];

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="bg-white rounded-xl shadow-md overflow-hidden">
        {/* Progress bar */}
        <div className="bg-[#F5F0E5] px-6 py-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif text-lg font-semibold text-primary">{stepTitles[currentStepIndex]}</h3>
            <span className="text-sm text-gray-500">Step {step} of {steps}</span>
          </div>
          <div className="w-full bg-[#E6DBC8] rounded-full h-2">
            <div className="bg-[#D4B06A] h-2 rounded-full transition-all duration-300 ease-out" style={{ width: getProgressWidth() }}></div>
          </div>
        </div>

        <CardContent className="p-6 md:p-8">
          {/* Step 1: First Person */}
          {currentStepIndex === 0 && (
            <div className="step-transition">
              <h3 className="font-serif text-xl text-center mb-6">Tell us about the first person</h3>
              <Form {...form1}>
                <form onSubmit={form1.handleSubmit(onSubmitStep1)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form1.control}
                      name="person1.name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form1.control}
                      name="person1.gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <Select 
                            onValueChange={field.onChange} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form1.control}
                      name="person1.dateOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date of Birth</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form1.control}
                      name="person1.timeOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Time of Birth</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form1.control}
                      name="person1.placeOfBirth"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Place of Birth</FormLabel>
                          <FormControl>
                            <Input placeholder="City, Country" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="flex justify-end">
                    <Button type="submit" className="bg-primary hover:bg-primary/90 text-white">
                      Continue
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          )}

          {/* Step 2: Second Person */}
          {currentStepIndex === 1 && (
            <div className="step-transition">
              <h3 className="font-serif text-xl text-center mb-6">Now tell us about the second person</h3>
              <Form {...form2}>
                <form onSubmit={form2.handleSubmit(onSubmitStep2)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form2.control}
                      name="person2.name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form2.control}
                      name="person2.gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <Select 
                            onValueChange={field.onChange} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form2.control}
                      name="person2.dateOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date of Birth</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form2.control}
                      name="person2.timeOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Time of Birth</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form2.control}
                      name="person2.placeOfBirth"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Place of Birth</FormLabel>
                          <FormControl>
                            <Input placeholder="City, Country" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="flex justify-between">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={back}
                      className="text-gray-600 hover:text-gray-800"
                    >
                      Back
                    </Button>
                    <Button type="submit" className="bg-primary hover:bg-primary/90 text-white">
                      Continue
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {currentStepIndex === 2 && (
            <div className="step-transition">
              <h3 className="font-serif text-xl text-center mb-6">Confirm your details</h3>
              <div className="space-y-6">
                <div className="bg-[#F5F0E5] rounded-lg p-4 space-y-3">
                  <h4 className="font-medium text-primary">First Person</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <p className="text-gray-500">Name:</p>
                    <p className="font-medium">{formData.person1.name}</p>
                    <p className="text-gray-500">Gender:</p>
                    <p className="font-medium">{formData.person1.gender}</p>
                    <p className="text-gray-500">Date of Birth:</p>
                    <p className="font-medium">{formData.person1.dateOfBirth}</p>
                    <p className="text-gray-500">Time of Birth:</p>
                    <p className="font-medium">{formData.person1.timeOfBirth}</p>
                    <p className="text-gray-500">Place of Birth:</p>
                    <p className="font-medium">{formData.person1.placeOfBirth}</p>
                  </div>
                </div>
                
                <div className="bg-[#F5F0E5] rounded-lg p-4 space-y-3">
                  <h4 className="font-medium text-primary">Second Person</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <p className="text-gray-500">Name:</p>
                    <p className="font-medium">{formData.person2.name}</p>
                    <p className="text-gray-500">Gender:</p>
                    <p className="font-medium">{formData.person2.gender}</p>
                    <p className="text-gray-500">Date of Birth:</p>
                    <p className="font-medium">{formData.person2.dateOfBirth}</p>
                    <p className="text-gray-500">Time of Birth:</p>
                    <p className="font-medium">{formData.person2.timeOfBirth}</p>
                    <p className="text-gray-500">Place of Birth:</p>
                    <p className="font-medium">{formData.person2.placeOfBirth}</p>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={back}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    Back
                  </Button>
                  <Button 
                    type="button" 
                    onClick={handleCalculate}
                    disabled={calculateMutation.isPending}
                    className="bg-[#D4B06A] hover:bg-[#bd9a54] text-white"
                  >
                    {calculateMutation.isPending ? "Calculating..." : "Calculate Compatibility"}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
