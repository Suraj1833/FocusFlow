import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import jiraLogoUrl from '@assets/generated_images/JIRA_software_logo_2553f18c.png';

interface JIRAConnectionProps {
  onConnect: () => void;
  onBack: () => void;
}

export default function JIRAConnection({ onConnect, onBack }: JIRAConnectionProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    // Simulate connection process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsConnected(true);
    setIsConnecting(false);
    // Redirect to dashboard after a brief success state
    setTimeout(() => {
      onConnect();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card>
          <CardHeader className="text-center space-y-4">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mx-auto w-20 h-20 bg-white rounded-xl flex items-center justify-center shadow-lg"
            >
              <img src={jiraLogoUrl} alt="JIRA" className="w-12 h-12 object-contain" />
            </motion.div>
            <CardTitle className="text-2xl">Connect to JIRA</CardTitle>
            <CardDescription>
              Connect your JIRA workspace to sync your tickets and start focusing on what matters most.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {isConnected ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-4"
              >
                <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-600 dark:text-green-400">Connected Successfully!</h3>
                  <p className="text-sm text-muted-foreground mt-1">Redirecting to your dashboard...</p>
                </div>
              </motion.div>
            ) : (
              <div className="space-y-6">
                <div className="bg-muted/30 rounded-lg p-4 space-y-2">
                  <h4 className="font-medium text-sm">What you'll get:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Daily focus task recommendations</li>
                    <li>• AI-powered task breakdowns</li>
                    <li>• Progress tracking and streaks</li>
                  </ul>
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={onBack}
                    className="flex-1"
                    data-testid="button-back"
                  >
                    Back
                  </Button>
                  <Button 
                    onClick={handleConnect}
                    disabled={isConnecting}
                    className="flex-1"
                    data-testid="button-connect-jira"
                  >
                    {isConnecting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Connecting...
                      </>
                    ) : (
                      "Connect JIRA"
                    )}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}