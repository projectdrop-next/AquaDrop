import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplet } from "lucide-react";
import { useSendOtp, useVerifyOtp } from "@/lib/api-hooks";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [, setLocation] = useLocation();
  const { setUser } = useAuth();
  const { toast } = useToast();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const sendOtpMutation = useSendOtp();
  const verifyOtpMutation = useVerifyOtp();

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 10) {
      try {
        const result = await sendOtpMutation.mutateAsync("+91" + phone);
        setStep("otp");
        toast({
          title: "OTP Sent",
          description: `OTP: ${result.otp} (Development Mode)`,
        });
      } catch (error: any) {
        toast({
          title: "Error",
          description: error.message || "Failed to send OTP",
          variant: "destructive",
        });
      }
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join("");
    if (otpValue.length === 6) {
      try {
        const result = await verifyOtpMutation.mutateAsync({
          phone: "+91" + phone,
          otp: otpValue,
        });
        
        if (result.success && result.user) {
          setUser(result.user);
          toast({
            title: "Welcome!",
            description: "Successfully logged in",
          });
          setLocation("/");
        }
      } catch (error: any) {
        toast({
          title: "Error",
          description: error.message || "Invalid OTP",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-card-border">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Droplet className="w-8 h-8 text-primary" />
          </div>
          <div>
            <CardTitle className="text-2xl font-semibold">Welcome to AquaFlow</CardTitle>
            <CardDescription className="mt-2">
              {step === "phone" 
                ? "Enter your phone number to get started" 
                : "Enter the OTP sent to your phone"}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          {step === "phone" ? (
            <form onSubmit={handlePhoneSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <div className="flex gap-2">
                  <div className="w-20">
                    <Input 
                      value="+91" 
                      disabled 
                      className="text-center"
                      data-testid="input-country-code"
                    />
                  </div>
                  <Input
                    type="tel"
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    className="flex-1"
                    data-testid="input-phone"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  We'll send you a one-time password
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full"
                disabled={phone.length !== 10 || sendOtpMutation.isPending}
                data-testid="button-get-otp"
              >
                {sendOtpMutation.isPending ? "Sending..." : "Get OTP"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Enter OTP</label>
                <div className="flex gap-2 justify-center">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      className="w-12 h-12 text-center text-lg font-semibold"
                      data-testid={`input-otp-${index}`}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Sent to +91 {phone}
                </p>
              </div>

              <div className="space-y-3">
                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={otp.join("").length !== 6 || verifyOtpMutation.isPending}
                  data-testid="button-verify-otp"
                >
                  {verifyOtpMutation.isPending ? "Verifying..." : "Verify & Continue"}
                </Button>
                <Button 
                  type="button" 
                  variant="ghost" 
                  className="w-full"
                  onClick={() => setStep("phone")}
                  data-testid="button-change-number"
                >
                  Change Number
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
