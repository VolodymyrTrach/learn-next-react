'use server';

import { redirect } from "next/navigation";
import { addMeal } from "./meals";
import { revalidatePath } from "next/cache";

const isInvalidTextInput = (input) => {
    return !input || input.trim().length === 0;
}

export async function shareMeal(prevState, formData) {
    const mealData = {
        creator: formData.get('creator'),
        creator_email: formData.get('creator_email'),
        title: formData.get('title'),
        summary: formData.get('summary'),
        instructions: formData.get('instructions'),
        image: formData.get('image'),
    };
    if (isInvalidTextInput(mealData.creator) ||
        isInvalidTextInput(mealData.creator_email) ||
        !mealData.creator_email.includes('@') ||
        isInvalidTextInput(mealData.title) ||
        isInvalidTextInput(mealData.summary) ||
        isInvalidTextInput(mealData.instructions) ||
        !mealData.image) {
        return{
            message: 'Invalid input - please check your data.'
        }
    }
    await addMeal(mealData)
    revalidatePath('/meals');
    redirect('/meals');
};