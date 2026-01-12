import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/Input";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/hooks/useAuth";
import { Loader } from "@/components/Loader";
import { signupSchema } from "@/lib/validations/auth";
import { z } from "zod";
import { toast } from "sonner";
const SignupPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string[];
    form?: string;
  }>({});
  const { signup, loginWithGoogle, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Zod validation
    try {
      signupSchema.parse({ name, email, password });
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors: {
          name?: string;
          email?: string;
          password?: string[];
        } = {};
        err.errors.forEach((error) => {
          const field = error.path[0] as "name" | "email" | "password";
          if (field === "password") {
            // Collect all password errors
            if (!fieldErrors.password) {
              fieldErrors.password = [];
            }
            fieldErrors.password.push(error.message);
          } else {
            // For other fields, only keep the first error
            if (!fieldErrors[field]) {
              fieldErrors[field] = error.message;
            }
          }
        });
        setErrors(fieldErrors);
        return;
      }
    }

    try {
      await signup(email, password, name);
      toast.success("Account created successfully! Welcome to NourishAI 🎉");
      navigate("/dashboard");
    } catch (err) {
      // Firebase error handling
      const errorCode = (err as { code?: string })?.code;
      if (errorCode === "auth/email-already-in-use") {
        setErrors({ form: "This email is already registered" });
      } else if (errorCode === "auth/invalid-email") {
        setErrors({ form: "Invalid email address" });
      } else if (errorCode === "auth/weak-password") {
        setErrors({ form: "Password is too weak" });
      } else if (errorCode === "auth/network-request-failed") {
        setErrors({ form: "Network error. Please check your connection." });
      } else {
        setErrors({ form: "Failed to create account. Please try again." });
      }
    }
  };

  const handleGoogleSignup = async () => {
    setErrors({});
    try {
      await loginWithGoogle();
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (err) {
      const errorCode = (err as { code?: string })?.code;
      if (errorCode === "auth/popup-closed-by-user") {
        setErrors({ form: "Sign-up popup was closed" });
      } else if (errorCode === "auth/network-request-failed") {
        setErrors({ form: "Network error. Please check your connection." });
      } else {
        setErrors({ form: "Failed to sign up with Google" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side - Image (hidden on mobile) */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center">
            <div className="text-6xl mb-6">🌱</div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Start Your Health Journey
            </h2>
            <p className="text-muted-foreground max-w-md">
              Join our community and discover recipes perfectly tailored to your
              dietary needs.
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="mb-8">
            <Logo size="lg" />
            <h1 className="font-display text-3xl font-bold text-foreground mt-8 mb-2">
              Create your account
            </h1>
            <p className="text-muted-foreground">
              Start generating personalized healthy recipes
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {errors.form && (
              <div className="bg-destructive/10 text-destructive text-sm p-4 rounded-xl border border-destructive/20">
                {errors.form}
              </div>
            )}

            <div>
              <Input
                label="Full Name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={<User className="h-5 w-5" />}
              />
              {errors.name && (
                <p className="text-destructive text-sm mt-1.5 ml-1">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="h-5 w-5" />}
              />
              {errors.email && (
                <p className="text-destructive text-sm mt-1.5 ml-1">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={<Lock className="h-5 w-5" />}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[42px] text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {!errors.password && (
                <p className="text-muted-foreground text-xs mt-1.5 ml-1">
                  Must be 8+ characters with uppercase, lowercase, number, and
                  special character
                </p>
              )}
              {errors.password && (
                <div className="mt-1.5 ml-1 space-y-1">
                  {errors.password.map((error, index) => (
                    <p
                      key={index}
                      className="text-destructive text-sm flex items-start gap-1.5"
                    >
                      <span className="text-destructive mt-0.5">•</span>
                      <span>{error}</span>
                    </p>
                  ))}
                </div>
              )}
            </div>

            <p className="text-xs text-muted-foreground">
              By signing up, you agree to our{" "}
              <a href="#" className="text-primary hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-primary hover:underline">
                Privacy Policy
              </a>
            </p>

            <Button
              type="submit"
              variant="hero"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader size="sm" className="mr-2" />
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-background text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full"
              onClick={handleGoogleSignup}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader size="sm" className="mr-2" />
                  Connecting...
                </>
              ) : (
                <>
                  <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Continue with Google
                </>
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-medium hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
