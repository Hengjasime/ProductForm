"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { createProduct } from "@/data/productnew";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { X, Upload } from "lucide-react";

// 1. Improved Validation Schema
const formSchema = z.object({
  title: z.string().min(2),
  price: z.coerce.number().min(0.01),
  category: z.string().min(1),
  description: z.string().min(10),
  // Validation for the File object
  product_image: z.array(z.instanceof(File)).min(1),
});

type FormValues = z.infer<typeof formSchema>;

export default function ProductForm() {
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      price: 0,
      category: "",
      description: "",
      product_image: [],
    },
  });

  const images = form.watch("product_image");

  const { getRootProps, getInputProps } = useDropzone({
    accept: { "image/*": [] },
    multiple: true,
    onDrop(files) {
      form.setValue("product_image", [...images, ...files], {
        shouldValidate: true,
      });
    },
  });
  function onSubmit(values: FormValues) { 
    startTransition(async () => {
      const formData = new FormData();

      formData.append("title", values.title);
      formData.append("price", String(values.price));
      formData.append("category", values.category);
      formData.append("description", values.description);

      values.product_image.forEach((file) => {
        formData.append("images", file);
      });

      const result = await createProduct(formData);

      if (!result.success) {
        toast.error("Failed to create product");
        return;
      }
      toast.success("Product created successfully");
      form.reset();
    });
  }

 return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Create Product</CardTitle>
        <CardDescription>
          Add product details and upload images
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label>Title</Label>
            <Input {...form.register("title")} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Price</Label>
              <Input type="number" step="0.01" {...form.register("price")} />
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Input {...form.register("category")} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea rows={4} {...form.register("description")} />
          </div>

          <div className="space-y-2">
            <Label>Product Images</Label>

            <div
              {...getRootProps()}
              className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:bg-muted"
            >
              <input {...getInputProps()} />
              <Upload className="mx-auto mb-2 h-6 w-6 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Drag & drop or click to upload images
              </p>
            </div>

            {images.length > 0 && (
              <ul className="space-y-2">
                {images.map((file, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                  >
                    <span className="truncate">{file.name}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        form.setValue(
                          "product_image",
                          images.filter((_, i) => i !== index),
                          { shouldValidate: true }
                        )
                      }
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Creating..." : "Create Product"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
