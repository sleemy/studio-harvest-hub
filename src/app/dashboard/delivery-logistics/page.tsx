"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getDeliverySuggestion, type FormState } from "./actions";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bot, Loader2, Sparkles } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-4 w-4" />
      )}
      Get Suggestion
    </Button>
  );
}

export default function DeliveryLogisticsPage() {
  const initialState: FormState = { message: "", fields: {}, suggestion: undefined };
  const [state, formAction] = useFormState(getDeliverySuggestion, initialState);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-headline font-bold tracking-tight flex items-center gap-2">
          <Bot /> AI Delivery Assistant
        </h1>
        <p className="mt-2 text-muted-foreground">
          Get AI-powered suggestions for the best way to fulfill an order based on current conditions.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Order Context</CardTitle>
            <CardDescription>
              Provide the details for which you need a delivery suggestion.
            </CardDescription>
          </CardHeader>
          <form action={formAction}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="orderDetails">Order Details</Label>
                <Textarea
                  id="orderDetails"
                  name="orderDetails"
                  placeholder="e.g., 2 dozen eggs, 1 sourdough loaf to 123 Main St, 5 miles away."
                />
                 {state.fields?.orderDetails && <p className="text-sm text-destructive">{state.fields.orderDetails}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="weatherConditions">Weather Conditions</Label>
                <Input
                  id="weatherConditions"
                  name="weatherConditions"
                  placeholder="e.g., Sunny, 75°F"
                />
                 {state.fields?.weatherConditions && <p className="text-sm text-destructive">{state.fields.weatherConditions}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="deliveryServiceAvailability">Delivery Service Availability</Label>
                <Input
                  id="deliveryServiceAvailability"
                  name="deliveryServiceAvailability"
                  placeholder="e.g., Local courier available until 5pm, self-delivery possible."
                />
                 {state.fields?.deliveryServiceAvailability && <p className="text-sm text-destructive">{state.fields.deliveryServiceAvailability}</p>}
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>AI Suggestion</CardTitle>
            <CardDescription>
              The recommended delivery plan will appear here.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex items-center justify-center">
            {state.suggestion ? (
              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="font-semibold text-base mb-1">Suggested Delivery Method</h3>
                  <p className="p-3 bg-muted rounded-md">{state.suggestion.suggestedDeliveryMethod}</p>
                </div>
                 <div>
                  <h3 className="font-semibold text-base mb-1">Suggested Delivery Timing</h3>
                  <p className="p-3 bg-muted rounded-md">{state.suggestion.suggestedDeliveryTiming}</p>
                </div>
                 <div>
                  <h3 className="font-semibold text-base mb-1">Reasoning</h3>
                  <p className="p-3 bg-muted rounded-md">{state.suggestion.reasoning}</p>
                </div>
              </div>
            ) : (
                 <div className="text-center text-muted-foreground">
                    <Sparkles className="mx-auto h-12 w-12" />
                    <p className="mt-2">Your suggestion is waiting.</p>
                </div>
            )}
             {state.message && !state.suggestion && (
              <Alert variant={state.fields ? "destructive" : "default"} className="mt-4">
                <AlertTitle>{state.fields ? "Error" : "Status"}</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
