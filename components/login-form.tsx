"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Label } from "@radix-ui/react-label";
import { Button } from "@/lib/button";
// ✅ Zod schema
const formSchema = z.object({
  email: z
    .string()
    .nonempty("Please input email")
    .email("Invalid email"),
  password: z
    .string()
    .nonempty("Please input password")
    .min(8, "At least 8 characters"),
});

// ✅ Type from schema
type LoginFormType = z.infer<typeof formSchema>;

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginFormType>({
    resolver: zodResolver(formSchema),
  });

  function loginSubmit(data: LoginFormType) {
    console.log("login clicked:", data);
  }

  console.log(watch("email"));

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(loginSubmit)}>
          <div className="flex flex-col gap-6">
            {/* Email */}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <input
                id="email"
                type="email"
                placeholder="m@example.com"
                {...register("email")}
              />
              <p className="text-red-500 text-sm">
                {errors.email?.message}
              </p>
            </div>

            {/* Password */}
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <input
                id="password"
                type="password"
                {...register("password")}
              />
              <p className="text-red-500 text-sm">
                {errors.password?.message}
              </p>
            </div>

            {/* Buttons */}
            
            <Button type="submit" className="w-full">
              Login
            </Button>

            <Button variant="outline" className="w-full">
              Login with Google
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
