"use client"

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  const [userType, setUserType] = useState<"farmer" | "veterinarian" | "seller">("farmer");

  return (
    <div className="container relative min-h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
        <div className="absolute inset-0">
          <Image
            src={userType === "farmer" ? "/vet.jpg" : userType === "veterinarian" ? "/vet2.jpg" : "/vet.jpg"}
            alt={`${userType} background`}
            fill
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-green-950/60" />
        </div>
        <div className="relative z-20 flex items-center text-lg font-medium">
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              {userType === "farmer" 
                ? "Access your livestock management tools and connect with veterinarians."
                : userType === "veterinarian"
                ? "Manage your practice and provide expert care to your clients."
                : "List your products and reach thousands of farmers."}
            </p>
            <footer className="text-sm">
              Join our growing community of {userType}s
            </footer>
          </blockquote>
        </div>
      </div>
      <div className="lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-green-950">
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>
          <Tabs defaultValue="farmer" className="w-full" onValueChange={(value) => setUserType(value as "farmer" | "veterinarian" | "seller")}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="farmer">Farmer</TabsTrigger>
              <TabsTrigger value="veterinarian">Veterinarian</TabsTrigger>
              <TabsTrigger value="seller">Seller</TabsTrigger>
            </TabsList>
            {["farmer", "veterinarian", "seller"].map((type) => (
              <TabsContent key={type} value={type}>
                <Card>
                  <CardHeader>
                    <CardTitle>Login as {type}</CardTitle>
                    <CardDescription>
                      {type === "farmer" 
                        ? "Access your farm management dashboard"
                        : type === "veterinarian"
                        ? "Access your veterinary practice portal"
                        : "Access your seller dashboard"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="name@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input id="password" type="password" />
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col space-y-4">
                    <Button className="w-full bg-green-950 hover:bg-green-900">
                      Sign In
                    </Button>
                    <div className="text-sm text-center text-gray-600">
                      Don&apos;t have an account?{" "}
                      <Link href="/auth/register" className="text-green-950 hover:underline">
                        Sign up
                      </Link>
                    </div>
                  </CardFooter>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
}
