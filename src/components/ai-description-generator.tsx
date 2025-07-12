"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { generatePortfolioDescription } from "@/ai/flows/generate-portfolio-description";
import { Sparkles } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  experience: z.string().min(10, "Please provide some details about your experience."),
  skills: z.string().min(3, "Please list at least one skill."),
});

const AiDescriptionGenerator = () => {
  const [generatedDescription, setGeneratedDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      experience: "",
      skills: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedDescription("");
    try {
      const result = await generatePortfolioDescription({
        ...values,
        style: "professional",
      });
      if (result.description) {
        setGeneratedDescription(result.description);
      } else {
        throw new Error("Failed to generate description.");
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "There was an issue generating your description. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Bio Generator</CardTitle>
        <CardDescription>
          Don't know what to write? Fill in the fields below and let our AI craft a professional bio for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Jane Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skills</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., React, Next.js, Figma" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
              control={form.control}
              name="experience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Experience Summary</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Briefly describe your key roles and achievements."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                "Generating..."
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Description
                </>
              )}
            </Button>
          </form>
        </Form>

        {(isLoading || generatedDescription) && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-2">Generated Description:</h3>
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                {isLoading ? (
                   <div className="space-y-2">
                    <div className="h-4 bg-muted-foreground/20 rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-muted-foreground/20 rounded w-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                    <div className="h-4 bg-muted-foreground/20 rounded w-5/6 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                ) : (
                  <p className="text-foreground/90 whitespace-pre-wrap">{generatedDescription}</p>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AiDescriptionGenerator;
