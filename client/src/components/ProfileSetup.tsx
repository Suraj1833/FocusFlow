import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { useState } from "react";
import { User, Briefcase } from "lucide-react";

interface ProfileSetupProps {
  onContinue: (profile: { name: string; email: string; role: string }) => void;
  onBack: () => void;
}

export default function ProfileSetup({
  onContinue,
  onBack,
}: ProfileSetupProps) {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.name && profile.email && profile.role) {
      onContinue(profile);
    }
  };

  const isValid = profile.name && profile.email && profile.role;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md">
        <Card>
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Create Your Profile</CardTitle>
            <CardDescription>
              Tell us a bit about yourself to personalize your FocusFlow
              experience.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                  placeholder="Enter your full name"
                  data-testid="input-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  placeholder="Enter your email"
                  data-testid="input-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select
                  value={profile.role}
                  onValueChange={(value) =>
                    setProfile({ ...profile, role: value })
                  }>
                  <SelectTrigger data-testid="select-role">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="software-developer">
                      Software Developer Intern
                    </SelectItem>
                    <SelectItem value="frontend-developer">
                      Frontend Developer Intern
                    </SelectItem>
                    <SelectItem value="backend-developer">
                      Backend Developer Intern
                    </SelectItem>
                    <SelectItem value="fullstack-developer">
                      Fullstack Developer Intern
                    </SelectItem>
                    <SelectItem value="qa-engineer">
                      QA Engineer Intern
                    </SelectItem>
                    <SelectItem value="devops-engineer">
                      DevOps Engineer Intern
                    </SelectItem>
                    <SelectItem value="devops-engineer">Others</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onBack}
                  className="flex-1"
                  data-testid="button-back">
                  Back
                </Button>
                <Button
                  type="submit"
                  disabled={!isValid}
                  className="flex-1"
                  data-testid="button-continue">
                  Continue
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
