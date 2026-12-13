import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { insertInquirySchema } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Loader2, ArrowRight, HeartPulse, Stethoscope, AlertCircle, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Extend schema for form validation with custom messages
const formSchema = insertInquirySchema.extend({
  age: z.coerce
    .number({ invalid_type_error: "숫자만 입력해주세요" })
    .min(20, "20세 이상 입력 가능합니다")
    .max(60, "60세 이하 입력 가능합니다"),
  amh: z.coerce
    .number({ invalid_type_error: "숫자만 입력해주세요" })
    .min(0, "0 이상의 수치를 입력해주세요")
    .max(20, "올바른 수치를 입력해주세요"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Guide() {
  const [result, setResult] = useState<"warning" | "normal" | null>(null);
  const { toast } = useToast();
  const createInquiry = useCreateInquiry();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: undefined,
      amh: undefined,
    },
  });

  const onSubmit = (data: FormValues) => {
    // 1. Calculate logic immediately for UX
    // Condition: Age >= 35 AND AMH < 1.0
    const isWarning = data.age >= 35 && data.amh < 1.0;
    
    // 2. Optimistic update
    setResult(isWarning ? "warning" : "normal");
    
    // 3. Persist to backend (fire and forget for this UI flow)
    createInquiry.mutate(data, {
      onError: () => {
        // Silently fail or show toast - failing to save shouldn't block the user from seeing results
        console.error("Failed to save inquiry stats");
      }
    });

    // Scroll to result slightly
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  const handleReset = () => {
    setResult(null);
    form.reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24">
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50vh] h-[50vh] rounded-full bg-gradient-to-b from-primary/10 to-transparent blur-3xl opacity-60" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vh] h-[40vh] rounded-full bg-gradient-to-t from-accent/10 to-transparent blur-3xl opacity-60" />
      </div>

      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 px-6 flex flex-col gap-6">
          {/* Input Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 rounded-3xl"
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-base font-bold text-gray-700 ml-1">
                  나이 (만)
                </label>
                <div className="relative">
                  <input
                    {...form.register("age")}
                    type="number"
                    placeholder="예: 35"
                    className="input-mobile w-full pl-12"
                    inputMode="numeric"
                  />
                  <Stethoscope className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60 w-5 h-5" />
                </div>
                {form.formState.errors.age && (
                  <p className="text-destructive text-sm ml-1 font-medium">
                    {form.formState.errors.age.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-baseline ml-1">
                  <label className="block text-base font-bold text-gray-700">
                    AMH 수치
                  </label>
                  <span className="text-xs text-muted-foreground bg-gray-100 px-2 py-0.5 rounded-full">
                    난소 나이 측정 지표
                  </span>
                </div>
                <div className="relative">
                  <input
                    {...form.register("amh")}
                    type="number"
                    step="0.1"
                    placeholder="예: 0.8"
                    className="input-mobile w-full pl-12"
                    inputMode="decimal"
                  />
                  <HeartPulse className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60 w-5 h-5" />
                </div>
                {form.formState.errors.amh && (
                  <p className="text-destructive text-sm ml-1 font-medium">
                    {form.formState.errors.amh.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full btn-mobile bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2 mt-4"
              >
                {form.formState.isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    설명 보기 <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Result Card - Animated Reveal */}
          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`
                  rounded-3xl p-6 shadow-xl border-2 mb-8
                  ${result === "warning" 
                    ? "bg-white border-orange-100 shadow-orange-500/10" 
                    : "bg-white border-blue-100 shadow-blue-500/10"}
                `}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`
                    p-3 rounded-2xl shrink-0
                    ${result === "warning" ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600"}
                  `}>
                    {result === "warning" ? (
                      <AlertCircle className="w-8 h-8" />
                    ) : (
                      <CheckCircle2 className="w-8 h-8" />
                    )}
                  </div>
                  <div>
                    <h2 className={`text-2xl font-bold mb-1 ${result === "warning" ? "text-orange-700" : "text-blue-700"}`}>
                      {result === "warning" ? "난소 예비력 저하 의심" : "일반 안내"}
                    </h2>
                    <p className="text-sm text-muted-foreground font-medium">
                      입력하신 정보를 바탕으로 한 결과입니다.
                    </p>
                  </div>
                </div>

                <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl">
                  {result === "warning" ? (
                    <p>
                      <strong className="text-orange-700">난소 나이가 실제 나이보다 많을 수 있습니다.</strong><br/>
                      시간이 지날수록 난소 기능이 빠르게 저하될 수 있으므로, 
                      적극적인 난임 치료(시험관 시술 등)를 고려해야 할 수 있습니다. 
                      <br/><br/>
                      빠른 시일 내에 전문의와 상담하시기를 권장합니다.
                    </p>
                  ) : (
                    <p>
                      현재 입력하신 수치로는 <strong className="text-blue-700">일반적인 범위에 해당</strong>하거나, 
                      추가적인 정밀 검사가 필요할 수 있습니다. 
                      <br/><br/>
                      개인의 건강 상태에 따라 다를 수 있으므로, 전문의와 상담하여 
                      구체적인 임신 계획을 세우세요.
                    </p>
                  )}
                </div>
                
                <button 
                  onClick={handleReset}
                  className="w-full mt-6 py-3 text-sm font-medium text-gray-400 hover:text-gray-600 underline"
                >
                  다시 입력하기
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        
        <Footer />
      </div>
    </div>
  );
}
