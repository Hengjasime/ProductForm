import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "./button";
import { PostResponse } from "./post";


export default function Cards({
    userId,
    id,
    title,
    body,
}: PostResponse) {
  return (
    <Card className="w-[400px]">
      <CardHeader>
        <CardTitle>Login</CardTitle>
      </CardHeader>

      <CardContent>
        <form className="flex flex-col gap-6">
          {/* Email */}
          <div className="grid gap-2">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="me@example.com"
              required
            />
          </div>

          {/* Password */}
          <div className="grid gap-2">
            <div className="flex items-center">
              <label htmlFor="password">Password</label>
              <a
                href="#"
                className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
              >
                Forgot your password?
              </a>
            </div>
            <input id="password" type="password" required />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-2">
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
  )
}
