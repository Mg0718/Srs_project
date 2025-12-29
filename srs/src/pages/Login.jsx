import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useAuth } from "../context/AuthContext";
import db from "../data/db.json";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const result = login(formData.email, formData.password, db.users);
    
    if (result.success) {
      console.log("Login successful:", result.user);
      navigate("/dashboard");
    } else {
      setError(result.error);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <Card className="w-full max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          <CardHeader className="p-6 pb-4">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="mb-1">Login to your account</CardTitle>
                <CardDescription>
                  Enter your credentials to access the hiring system
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6 pt-0 flex-1">
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="admin@gov.in"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="h-11"
                  disabled={isLoading}
                  autoComplete="username"
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm text-muted-foreground underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="h-11"
                  disabled={isLoading}
                  autoComplete="current-password"
                />
              </div>
              {error && (
                <div className="p-3 bg-red-500/20 border border-red-500/50 text-red-400 rounded text-sm">
                  {error}
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className="flex-col gap-3 p-6 pt-0">
            <Button
              type="submit"
              variant="outline"
              className="w-full h-11"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
            <div className="text-xs text-muted-foreground space-y-1 border-t border-border pt-3 w-full">
              <p className="font-semibold mb-2">Demo Credentials:</p>
              <p>👤 Admin: admin@gov.in / admin123</p>
              <p>👔 Recruiter: recruiter@gov.in / recruiter123</p>
              <p>📝 Applicant: applicant@gov.in / applicant123</p>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}