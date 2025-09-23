import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Clock, CheckCircle2 } from "lucide-react";

interface ParkConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  currentTicket: string;
  newTicket: string;
  remainingTasks: number;
}

export default function ParkConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  currentTicket,
  newTicket,
  remainingTasks
}: ParkConfirmationModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <DialogTitle>Park Current Task?</DialogTitle>
              <DialogDescription className="mt-1">
                You're about to switch your focus
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Current Focus</span>
              <Badge variant="outline" className="font-mono text-xs">
                {currentTicket}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-orange-600 dark:text-orange-400">
              <Clock className="w-4 h-4" />
              <span>{remainingTasks} task{remainingTasks !== 1 ? 's' : ''} remaining</span>
            </div>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            ↓
          </div>

          <div className="bg-primary/10 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">New Focus</span>
              <Badge className="font-mono text-xs">
                {newTicket}
              </Badge>
            </div>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-medium text-amber-900 dark:text-amber-100">Switching Focus</div>
                <div className="text-amber-700 dark:text-amber-200 mt-1">
                  Your current progress will be saved, but switching focus frequently can reduce productivity.
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button 
            variant="outline" 
            onClick={onClose}
            data-testid="button-cancel-park"
          >
            Cancel
          </Button>
          <Button 
            onClick={onConfirm}
            data-testid="button-confirm-park"
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Confirm Switch
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}