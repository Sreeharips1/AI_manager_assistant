import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, LogIn, Mail, Lock, User, AlertCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface LoginProps {
  onSwitch: () => void;
}

export default function Login({ onSwitch }: LoginProps) {
  const { login } = useAuth();
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const result = await login(emailOrUsername.trim(), password);

    if (!result.success) {
      setError(result.error || "Login failed");
    } else {
      // ✅ reload to go to dashboard
      window.location.reload();
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
            <Bot size={24} className="text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            AI Project Manager
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sign in to your account
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          onSubmit={handleSubmit}
          className="section-card space-y-4"
        >
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Email or Username
            </label>
            <div className="relative">
              <Mail
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                className="input-clean w-full pl-9"
                placeholder="manager@demo.com"
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Password
            </label>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="password"
                className="input-clean w-full pl-9"
                placeholder="Any 4+ characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2 text-xs text-destructive bg-destructive/5 rounded-lg px-3 py-2.5"
              >
                <AlertCircle size={14} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            className="btn-primary w-full"
            disabled={isLoading}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              >
                <LogIn size={16} />
              </motion.div>
            ) : (
              <>
                <LogIn size={16} />
                Sign In
              </>
            )}
          </motion.button>

          <p className="text-xs text-center text-muted-foreground pt-1">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={onSwitch}
              className="text-primary font-medium hover:underline"
            >
              Create one
            </button>
          </p>
        </motion.form>

        {/* Demo credentials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 section-card"
        >
          <p className="text-xs font-medium text-muted-foreground mb-3">
            Demo Accounts
          </p>
          <div className="space-y-2">
            <DemoAccount
              icon={<User size={13} />}
              label="Manager"
              value="manager@demo.com"
            />
            <DemoAccount
              icon={<User size={13} />}
              label="Employee"
              value="sarah@demo.com"
            />
            <DemoAccount
              icon={<User size={13} />}
              label="Employee"
              value="marcus@demo.com"
            />
          </div>
          <p className="text-[11px] text-muted-foreground mt-3">
            Use any password with 4+ characters
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function DemoAccount({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-muted-foreground">{icon}</span>
      <span className="font-medium text-muted-foreground w-16">{label}</span>
      <code className="bg-muted px-2 py-0.5 rounded text-foreground font-mono text-[11px]">
        {value}
      </code>
    </div>
  );
}
