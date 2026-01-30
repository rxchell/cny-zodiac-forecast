import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, Copy, Check, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface ShareButtonProps {
  fortune?: string;
}

export default function ShareButton({ fortune }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const shareText = fortune 
    ? `My 2026 Year of the Rat fortune: "${fortune}" - Check yours at:`
    : `Check out your 2026 Year of the Rat fortune!`;
  
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Fortune link copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "2026 Year of the Rat - CNY Fortune",
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          console.log("Share failed:", err);
        }
      }
    }
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
      "_blank"
    );
  };

  const handleEmail = () => {
    window.open(
      `mailto:?subject=${encodeURIComponent("Your 2026 CNY Fortune!")}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`,
      "_blank"
    );
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          data-testid="button-share"
          variant="outline"
          size="sm"
          className="bg-white/10 backdrop-blur-sm border-white/20 text-white"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share2 className="w-5 h-5" />
            Share Your Fortune
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="bg-muted rounded-lg p-4">
            <p data-testid="text-share-preview" className="text-sm text-muted-foreground">{shareText}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {typeof navigator !== "undefined" && navigator.share && (
              <Button
                data-testid="button-native-share"
                onClick={handleNativeShare}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            )}

            <Button
              data-testid="button-copy-link"
              onClick={handleCopy}
              variant="outline"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="flex items-center"
                  >
                    <Check className="w-4 h-4 mr-2 text-green-500" />
                    Copied!
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="flex items-center"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Link
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>

            <Button
              data-testid="button-whatsapp"
              onClick={handleWhatsApp}
              className="bg-green-500 text-white"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>

            <Button
              data-testid="button-email"
              onClick={handleEmail}
              variant="outline"
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
