"use client";

import React, { useActionState, useState } from "react";
import { redirect, useRouter } from "next/navigation";
import { signUp } from "@/app/actions/sign-up.action";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const SignUp = () => {
  const [state, formAction] = useActionState(signUp as any, {
    step: "1",
    message: "",
    error: false,
  });

  const [email, setEmail] = useState("");

  return (
    <Card>
      <CardTitle>Create an account</CardTitle>
      <CardContent>
        {state.step === "1" && (
          <form action={formAction} className="space-y-4">
            <Label htmlFor="name">Full name</Label>
            <Input name="name" type="text" placeholder="Jane Doe" required />

            <Label htmlFor="email">Email</Label>
            <Input
              name="email"
              placeholder="you@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Label htmlFor="password">Password</Label>
            <Input
              name="password"
              placeholder="At least 8 characters"
              type="password"
              required
            />

            <Label htmlFor="confirmPassword">Confirm password</Label>
            <Input
              name="confirmPassword"
              placeholder="Confirm password"
              type="password"
              required
            />

            <Button type="submit">Create an Account</Button>
          </form>
        )}
        {state.step === "2" && (
          <form action={formAction} className="space-y-4">
            <Label htmlFor="email">Email</Label>
            <Input
              name="email"
              type="email"
              readOnly={true}
              value={email}
              className="bg-gray-50"
              required
            />

            <Label htmlFor="otp">OTP</Label>
            <Input
              name="otp"
              type="text"
              placeholder="Enter the OTP sent to your email"
              required
            />

            <Button type="submit">Verify OTP</Button>
          </form>
        )}
      </CardContent>
      <CardFooter className="flex-col">
        {state.step === "3" && <Button className="mb-5" onClick={() => redirect("/auth/sign-in")}> Login </Button>}
        {state.error && <p className="text-sm text-red-600">{state.message}</p>}
        {!state.error && state.message && (
          <p className="text-sm text-green-600">{state.message}</p>
        )}
        <p className="mt-4 text-sm text-gray-600">
          Already have an account?{" "}
          <a href="/auth/sign-in" className="text-indigo-600 hover:underline">
            Sign in
          </a>
        </p>
      </CardFooter>
    </Card>
  );
};

export default SignUp;
