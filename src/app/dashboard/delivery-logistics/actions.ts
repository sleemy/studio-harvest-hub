"use server";

import { deliveryLogisticsAssistance, type DeliveryLogisticsAssistanceInput, type DeliveryLogisticsAssistanceOutput } from "@/ai/flows/delivery-logistics-assistance";
import { z } from "zod";

const formSchema = z.object({
  orderDetails: z.string().min(10, { message: "Please provide more detail about the order." }),
  weatherConditions: z.string().min(3, { message: "Please describe the weather conditions." }),
  deliveryServiceAvailability: z.string().min(5, { message: "Please mention available delivery services." }),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  suggestion?: DeliveryLogisticsAssistanceOutput;
};

export async function getDeliverySuggestion(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    orderDetails: formData.get("orderDetails"),
    weatherConditions: formData.get("weatherConditions"),
    deliveryServiceAvailability: formData.get("deliveryServiceAvailability"),
  });

  if (!validatedFields.success) {
    const fields: Record<string, string> = {};
    for (const key in validatedFields.error.flatten().fieldErrors) {
      fields[key] = validatedFields.error.flatten().fieldErrors[key]![0];
    }
    return {
      message: "Please correct the errors below.",
      fields,
    };
  }

  try {
    const input: DeliveryLogisticsAssistanceInput = validatedFields.data;
    const suggestion = await deliveryLogisticsAssistance(input);
    return {
      message: "Here is your delivery suggestion.",
      suggestion,
    };
  } catch (error) {
    return {
      message: "An error occurred while generating the suggestion. Please try again.",
    };
  }
}
