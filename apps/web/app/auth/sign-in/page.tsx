"use client";

import React, { use, useState } from "react";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { signin } from "@/app/actions/auth/sign-in.action";
import { useActionState } from "react";

const SignIn = () => {
  const [state, formAction] = useActionState(signin as any, { message: "", sessionId: "", error: false });
  return (
    <Card>
      <CardTitle>Sign in</CardTitle>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              placeholder="you@example.com"
              type="email"
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              placeholder="Your password"
              type="password"
              required
            />
          </div>

          <Button type="submit" className="w-full">Sign in</Button>
        </form>
      </CardContent>
      <CardFooter className="flex-col">
        {state.message && (
          <p className={`text-sm ${state.error ? "text-red-600" : "text-green-600"}`}>{state.message}</p>
        )}
        <p className="mt-4 text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <a href="/auth/sign-up" className="text-indigo-600 hover:underline">
            Sign up
          </a>
        </p>
      </CardFooter>
    </Card>
  );
};

export default SignIn;
