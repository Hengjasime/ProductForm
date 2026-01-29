"use server";

import { z } from "zod";

const productSchema = z.object({
  title: z.string().min(2),
  price: z.coerce.number().min(0.01),
  category: z.string().min(1),
  description: z.string().min(10),
});

export async function createProduct(formData: FormData) {
  // Extract text fields
  const raw = {
    title: formData.get("title"),
    price: formData.get("price"),
    category: formData.get("category"),
    description: formData.get("description"),
  };

  const parsed = productSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  // Extract multiple images
  const images = formData.getAll("images") as File[];

  if (images.length === 0) {
    return {
      success: false,
      errors: { images: ["At least one image is required"] },
    };
  }

  // Validate images
  for (const file of images) {
    if (!file.type.startsWith("image/")) {
      return {
        success: false,
        errors: { images: ["Only image files are allowed"] },
      };
    }
  }

  // TODO: upload images / save to DB
  console.log("Product:", parsed.data);
  console.log("Images:", images.map((f) => f.name));

  return { success: true };
}
