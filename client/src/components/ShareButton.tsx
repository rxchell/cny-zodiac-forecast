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

  const shareUrl = "https://cny-zodiac-forecast.vercel.app/";
  
  const shareText = fortune 
    ? `My 2026 fortune: "${fortune}" - Check yours at: ${shareUrl}`
    : shareUrl;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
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
      `https://wa.me/?text=${encodeURIComponent(shareText)}`,
      "_blank"
    );
  };

  const handleEmail = () => {
    window.open(
      `mailto:?subject=${encodeURIComponent("Your 2026 CNY Fortune!")}&body=${encodeURIComponent(shareText)}`,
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
      <DialogContent className="sm:max-w-md bg-gradient-to-b from-red-700 to-red-800 border-2 border-yellow-500/50">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-yellow-400">
            <Share2 className="w-5 h-5" />
            Share Your Fortune
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-3">
            {typeof navigator !== "undefined" && navigator.share && (
              <Button
                data-testid="button-native-share"
                onClick={handleNativeShare}
                className="bg-yellow-500 hover:bg-yellow-600 text-red-900 font-semibold border-yellow-600"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            )}

            <Button
              data-testid="button-copy-link"
              onClick={handleCopy}
              className="bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 border border-yellow-500/50"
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
                    <Check className="w-4 h-4 mr-2 text-green-400" />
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
              className="bg-green-600 hover:bg-green-700 text-white border-green-700"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>

            <Button
              data-testid="button-email"
              onClick={handleEmail}
              className="bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 border border-yellow-500/50"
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
