
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import ivfProcessImg from "@assets/시험관_1767942020192.jpg";
import char1 from "@assets/제목_1768200996053.png";
import char2 from "@assets/제목_1768201061701.png";
import char3 from "@assets/제목_1768201085929.png";
import { 
  HeartPulse, 
  Activity, 
  ClipboardCheck, 
  Microscope, 
  ChevronLeft,
  ArrowRight,
  Maximize2,
  X,
  MessageCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [location, setLocation] = useLocation();

  const onConsult = () => window.open("https://jamsil.chamc.co.kr/appointment/consult/onlineConsultList.cha?cdIdx=300", "_blank");

  const categories = [
    {
      id: "status",
      title: "임신 준비 전 현재 상태 확인\n(나이·AMH별 준비 가이드)",
      category: "Guide 1",
      icon: Activity,
      path: "/guide/status"
    },
    {
      id: "checkup",
      title: "임신 준비 검사 안내\n(부부 기본 검사 및 시기)",
      category: "Guide 2",
      icon: ClipboardCheck,
      path: "/guide/checkup"
    },
    {
      id: "management",
      title: "임신 준비를 위한 생활 관리\n(영양제와 생활 습관 가이드)",
      category: "Guide 3",
      icon: HeartPulse,
      path: "/guide/management"
    },
    {
      id: "methods",
      title: "단계별 임신 시도 방법\n(TI / IUI / IVF 안내)",
      category: "Guide 4",
      icon: Microscope,
      path: "/guide/methods"
    },
    {
      id: "pgta",
      title: "배아 염색체 검사 (PGT-A) 안내",
      category: "Guide 5",
      icon: Microscope,
      path: "/guide/pgta"
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  if (location.startsWith("/guide/")) {
    const subPage = location.split("/")[2];
    return <DetailView subPage={subPage} onBack={() => setLocation("/")} onConsult={onConsult} />;
  }

  return (
    <div className="min-h-screen bg-[#fdfaf5] pb-10 font-sans text-[#4a4a4a]">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-[#eee] py-4 px-4 text-center shadow-sm relative">
        <h1 className="font-display text-xl text-[#d4a373] tracking-tight relative z-10 flex items-center justify-center gap-3 whitespace-pre-line">
          {"Dr. Amie가 드리는\n임신 준비 가이드"}
          <img src={char3} alt="" className="w-14 h-14 object-contain" />
        </h1>
      </header>

      <main className="max-w-md mx-auto px-4 pt-4 space-y-3">
        {categories.map((cat) => (
          <Card 
            key={cat.id} 
            className="border-none shadow-md bg-white rounded-2xl overflow-hidden hover-elevate transition-all active:scale-[0.98] cursor-pointer"
            onClick={() => setLocation(cat.path)}
          >
            <CardHeader className="flex flex-row items-center gap-3 p-4">
              <div className="bg-[#fff9f2] p-2.5 rounded-xl text-[#d4a373]">
                <cat.icon size={24} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-[10px] font-bold text-[#b08968] uppercase tracking-widest opacity-70">
                    {cat.category}
                  </p>
                </div>
                <CardTitle className="text-lg font-bold leading-tight text-[#5e503f] whitespace-pre-line">
                  {cat.title}
                </CardTitle>
              </div>
              <ArrowRight size={20} className="text-[#d4a373] opacity-50" />
            </CardHeader>
          </Card>
        ))}
      </main>

      <footer className="mt-8 px-8 py-8 bg-[#f4f1ea] text-center border-t border-[#e5e0d5]">
        <p className="text-xs text-[#a39e93] leading-relaxed max-w-xs mx-auto whitespace-pre-line">
          이 가이드는 진료 이해를 돕기 위한 참고 자료이며,{"\n"}
          개별 환자의 진단이나 치료를 대체하지 않습니다.{"\n"}
          최종 결정은 진료실에서 충분한 상담 후 이루어집니다.{"\n"}
          본 자료의 무단 복제 및 외부 배포를 금합니다.
        </p>
        <p className="text-[10px] text-[#b08968] mt-4 opacity-70">
          © 2026 YI.amie.Kim. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

function DetailView({ subPage, onBack, onConsult }: { subPage: string; onBack: () => void; onConsult: () => void }) {
  const [inputs, setInputs] = useState({
    age: "",
    amh: "",
    duration: ""
  });
  const [result, setResult] = useState<string | null>(null);
  const [isImgZoomed, setIsImgZoomed] = useState(false);

  const calculateResult = () => {
    const age = parseFloat(inputs.age);
    const amh = parseFloat(inputs.amh);
    const duration = parseInt(inputs.duration);

    if (isNaN(age) || isNaN(amh) || isNaN(duration)) return;

    // C 상태 (IVF 권유)
    // 40세 이상이더라도 AMH가 2.0 이상이고 시도 기간이 3개월 미만이면 B로 가도록 수정
    const isSpecialBForAge40 = age >= 40 && amh >= 2.0 && duration < 3;
    const isC = (age >= 40 && !isSpecialBForAge40) || amh < 1.0 || (age < 35 && duration >= 12) || (age >= 35 && duration >= 6);
    if (isC) {
      setResult("C");
      return;
    }

    // B 상태 (TI / IUI 권유)
    // 1. AMH 1점대(1.0 이상 2.0 미만)이면서 시도기간 3-6개월인 경우 (39세 미만)
    const isAmhRangeB = amh >= 1.0 && amh < 2.0 && duration >= 3 && duration <= 6 && age < 39;
    
    // 2. 기타 B 조건들
    // - 40세 이상 특수 케이스 포함
    const isStandardB = isSpecialBForAge40 || (age < 35 && duration >= 6 && duration <= 11) || (age >= 35 && duration >= 3 && duration <= 5);

    if (isAmhRangeB || isStandardB) {
      setResult("B");
      return;
    }

    // A 상태
    setResult("A");
  };

  return (
    <div className="min-h-screen bg-[#fdfaf5] pb-20 font-sans text-[#4a4a4a]">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-[#eee] py-3 px-4 flex items-center shadow-sm">
        <Button variant="ghost" size="icon" onClick={onBack} className="mr-2 text-[#d4a373] h-8 w-8">
          <ChevronLeft size={20} />
        </Button>
        <h1 className="font-display text-xl text-[#5e503f] flex-1 truncate pr-8 text-center">
          {subPage === "management" && "임신 준비를 위한 관리"}
          {subPage === "checkup" && "임신 준비를 위한 검사"}
          {subPage === "status" && "현재 상태 확인"}
          {subPage === "methods" && "임신 시도 방법들"}
          {subPage === "pgta" && "PGT-A 안내"}
        </h1>
      </header>

      <main className="max-w-md mx-auto px-4 pt-4">
        <AnimatePresence mode="wait">
          {subPage === "checkup" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 pb-6">
              <section className="bg-[#f0f9ff] p-6 rounded-3xl border border-[#e0f2fe]">
                <h3 className="text-[#0369a1] font-bold mb-2 flex items-center gap-2">
                  <Activity size={18} />
                  생리 주기별 검사 일정
                </h3>
                <p className="text-sm text-[#0c4a6e] mb-4 leading-relaxed whitespace-pre-line font-medium">
                  검사 시기는 개인의 주기에 따라 차이가 있을 수 있으니,{"\n"}의료진과 상의하여 일정을 확인해 주세요.
                </p>
                <div className="space-y-3">
                  {[
                    { day: "생리 2-3일", task: "기초 호르몬 혈액검사 & 난포 초음파" },
                    { day: "생리 6-11일", task: "자궁난관조영술 (나팔관 검사)" },
                    { day: "생리 12-14일", task: "배란 초음파 검사" },
                    { day: "생리 21일", task: "배란 확인 검사 (혈액 & 초음파)" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-white/50 p-3 rounded-xl border border-white/50">
                      <span className="text-xs font-bold text-[#0369a1] bg-white px-2 py-1 rounded-md shadow-sm shrink-0">{item.day}</span>
                      <span className="text-sm text-[#0c4a6e] font-medium">{item.task}</span>
                    </div>
                  ))}
                </div>
              </section>

              <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
                <CardContent className="p-4 space-y-6">
                  <div className="space-y-3">
                    <h4 className="text-lg font-bold text-[#b08968] border-l-4 border-[#d4a373] pl-3 tracking-tight">여성 기본 검사 항목</h4>
                    <div className="space-y-2">
                      {[
                        { title: "호르몬 검사", desc: "AMH(난소 나이), 갑상선 자극 호르몬, 유즙 분비 호르몬 등" },
                        { title: "초음파 검사", desc: "골반(자궁, 난소) 초음파를 통한 구조적 확인" },
                        { title: "혈청 검사", desc: "A, B형 간염, 풍진 항체 여부, 비타민 D 수치 확인" },
                        { title: "기타 암 검진", desc: "자궁경부암 검사, 유방 검진 (타원 시행 가능)" }
                      ].map((item, i) => (
                        <div key={i} className="flex gap-3 py-2 border-b border-[#f5f5f5] last:border-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#d4a373] mt-2 shrink-0" />
                          <div className="space-y-1">
                            <p className="text-base font-bold text-[#5e503f]">{item.title}</p>
                            <p className="text-sm text-[#6b705c]">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-[#b08968] border-l-4 border-[#d4a373] pl-3 tracking-tight">남성 검사</h4>
                    <div className="bg-[#fff9f2] p-5 rounded-2xl border border-[#fff0e0]">
                      <p className="font-bold text-[#5e503f] mb-2 flex items-center gap-2">
                        <ArrowRight size={16} className="text-[#d4a373]" />
                        정액 검사
                      </p>
                      <p className="text-sm text-[#6b705c] leading-relaxed whitespace-pre-line">
                        정확한 결과를 위해 2-3일간의 금욕 기간 후 시행합니다.{"\n"}정자의 수, 운동성, 모양 등을 종합적으로 확인합니다.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-2">
                    <h4 className="text-lg font-bold text-[#e76f51] border-l-4 border-[#e76f51] pl-3 tracking-tight">시술 시 필수 검사 (인공수정/시험관)</h4>
                    <ul className="space-y-3">
                      {[
                        "자궁난관조영술 (또는 자궁난관조영초음파) 결과 필수",
                        "남성 정액 검사 (6개월 이내 결과)",
                        "시험관 시술 시: 수면마취를 위한 추가 검사 진행"
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[#6b705c]">
                          <span className="text-[#e76f51] font-bold">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <p className="text-center text-xs text-[#a39e93] italic whitespace-pre-line px-4">
                “개인의 상황에 따라 필요한 검사 항목과 일정은{"\n"}전문의 상담을 통해 조정될 수 있습니다.”
              </p>

              <div className="px-4">
                <Button 
                  onClick={onConsult}
                  variant="outline"
                  className="w-full h-10 rounded-xl bg-white/50 border-[#d4a373]/30 text-[#5e503f] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#fff9f2]"
                >
                  <MessageCircle size={14} />
                  Dr. Amie에게 온라인 상담 신청하기
                </Button>
              </div>
            </motion.div>
          )}

          {subPage === "management" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 pb-6">
              <section className="bg-white p-6 rounded-3xl shadow-sm border border-[#eee] text-center">
                <p className="text-lg text-[#d4a373] font-bold mb-2 flex items-center justify-center gap-2">
                  소중한 만남을 응원합니다 ♥
                  <img src={char1} alt="" className="w-8 h-8 object-contain" />
                </p>
                <p className="text-sm text-[#6b705c] leading-relaxed whitespace-pre-line font-medium">
                  건강한 임신을 위한 생활 습관과 영양제 가이드입니다.{"\n"}작은 변화가 소중한 결실의 시작이 됩니다.
                </p>
              </section>

              <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
                <CardContent className="p-5 space-y-8">
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-[#b08968] border-l-4 border-[#d4a373] pl-3 tracking-tight">1. 체중 및 생활 습관</h4>
                    <div className="space-y-3">
                      <div className="bg-[#fff9f2] p-4 rounded-xl space-y-2">
                        <p className="font-bold text-[#5e503f] text-base">체중 관리 (Target BMI 18.5~25)</p>
                        <ul className="text-sm text-[#6b705c] space-y-1 list-disc pl-4">
                          <li>BMI 25 이상 또는 18.5 미만 시 생식 능력 감소 가능성</li>
                          <li>비만은 배란 장애 및 난소 반응 감소의 원인이 될 수 있습니다</li>
                        </ul>
                      </div>
                      <div className="bg-[#fff9f2] p-4 rounded-xl space-y-2">
                        <p className="font-bold text-[#5e503f] text-base">운동 (일주일에 150분)</p>
                        <ul className="text-sm text-[#6b705c] space-y-1 list-disc pl-4">
                          <li>걷기, 자전거 등 중등도 강도의 활동 권고</li>
                          <li>정서적 안정과 난임 치료 성공률 향상에 긍정적</li>
                        </ul>
                      </div>
                      <div className="bg-[#f2f6ff] p-4 rounded-xl space-y-2">
                        <p className="font-bold text-[#e76f51] text-base">금연 및 금주 (매우 중요)</p>
                        <ul className="text-sm text-[#6b705c] space-y-1 list-disc pl-4">
                          <li>흡연은 건강한 출산 가능성 및 시험관 성공률 저하</li>
                          <li>알코올은 남녀 모두의 가임력에 부정적 영향</li>
                          <li>임신 전부터 부부가 함께 금연·금주를 실천하세요</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-[#b08968] border-l-4 border-[#d4a373] pl-3 tracking-tight">2. 식이 및 카페인</h4>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <p className="font-bold text-[#5e503f] text-sm">추천 식단</p>
                        <p className="text-sm text-[#6b705c] leading-relaxed">
                          채소, 과일, 통곡물, 생선 위주의 식단은 난자의 질 개선과 정액 품질 향상, 출생률 증가에 도움이 됩니다.
                        </p>
                      </div>
                      <div className="bg-red-50/50 p-4 rounded-xl space-y-2">
                        <p className="font-bold text-red-600 text-sm">임신 중 섭취 주의</p>
                        <ul className="text-xs text-[#6b705c] space-y-1 list-disc pl-4">
                          <li>대형 어류(참치, 황새치 등) 섭취 제한</li>
                          <li>날계란, 덜 익은 고기, 저온살균하지 않은 유제품 피하기</li>
                          <li>과일·채소는 깨끗이 세척 후 섭취</li>
                        </ul>
                      </div>
                      <div className="space-y-2 pt-2">
                        <p className="font-bold text-[#5e503f] text-sm">카페인 제한</p>
                        <p className="text-sm text-[#6b705c] leading-relaxed">
                          하루 커피 2잔 미만(카페인 300mg 이하) 권고. 과도한 카페인은 유산 위험을 높일 수 있습니다.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-[#b08968] border-l-4 border-[#d4a373] pl-3 tracking-tight">3. 추천 영양제 가이드</h4>
                    <div className="grid gap-4">
                      <div className="flex gap-3 py-2 border-b border-[#f5f5f5]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#d4a373] mt-2 shrink-0" />
                        <div className="space-y-1">
                          <span className="text-base font-bold text-[#5e503f]">엽산 (Folic Acid)</span>
                          <p className="text-sm text-[#6b705c]">태아 신경관 결손 예방을 위해 임신 3개월 전부터 권장 (남편도 함께 섭취)</p>
                        </div>
                      </div>
                      <div className="flex gap-3 py-2 border-b border-[#f5f5f5]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#d4a373] mt-2 shrink-0" />
                        <div className="space-y-1">
                          <span className="text-base font-bold text-[#5e503f]">비타민 D</span>
                          <p className="text-sm text-[#6b705c]">난자의 질 개선과 착상 환경 조성에 도움</p>
                        </div>
                      </div>
                      <div className="flex gap-3 py-2 border-b border-[#f5f5f5]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#d4a373] mt-2 shrink-0" />
                        <div className="space-y-1">
                          <span className="text-base font-bold text-[#5e503f]">코엔자임 Q10</span>
                          <p className="text-sm text-[#6b705c]">항산화 작용을 통해 난소 기능 및 세포 활성화 지원</p>
                        </div>
                      </div>
                      <div className="flex gap-3 py-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#d4a373] mt-2 shrink-0" />
                        <div className="space-y-1">
                          <span className="text-base font-bold text-[#5e503f]">오메가-3</span>
                          <p className="text-sm text-[#6b705c]">혈액 순환 개선 및 자궁 내막 건강에 긍정적 영향</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="px-4">
                <Button 
                  onClick={onConsult}
                  variant="outline"
                  className="w-full h-10 rounded-xl bg-white/50 border-[#d4a373]/30 text-[#5e503f] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#fff9f2]"
                >
                  <MessageCircle size={14} />
                  Dr. Amie에게 온라인 상담 신청하기
                </Button>
              </div>

              <div className="mt-8 pt-4 border-t border-[#eee]">
                <p className="text-[10px] text-[#a39e93] leading-relaxed italic">
                  Reference: Preconception lifestyle advice for people with infertility. Cochrane Database Syst Rev. 2021
                </p>
                <p className="text-[10px] text-red-300 mt-1">※ 무단 전재 및 재배포 금지</p>
              </div>
            </motion.div>
          )}

          {subPage === "status" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <section className="bg-white p-6 rounded-3xl shadow-sm border border-[#eee]">
                <p className="text-sm text-[#6b705c] leading-relaxed whitespace-pre-line font-medium text-center">
                  나이, AMH 수치, 임신 시도 기간은{"\n"}임신 가능성을 단정하기 위한 것이 아니라,{"\n"}앞으로의 방향을 함께 고민하기 위한 정보입니다.
                </p>
              </section>

              {!result && (
                <div className="space-y-6 bg-white p-6 rounded-3xl shadow-sm border border-[#eee]">
                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-sm font-bold text-[#5e503f]">나이 (숫자)</Label>
                    <Input 
                      id="age" 
                      type="number" 
                      placeholder="예: 34" 
                      value={inputs.age} 
                      onChange={(e) => setInputs(prev => ({ ...prev, age: e.target.value }))}
                      className="h-12 rounded-xl border-[#eee] focus:ring-[#d4a373]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amh" className="text-sm font-bold text-[#5e503f]">AMH (숫자, 소수 가능)</Label>
                    <Input 
                      id="amh" 
                      type="number" 
                      step="0.1" 
                      placeholder="예: 1.5" 
                      value={inputs.amh} 
                      onChange={(e) => setInputs(prev => ({ ...prev, amh: e.target.value }))}
                      className="h-12 rounded-xl border-[#eee] focus:ring-[#d4a373]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration" className="text-sm font-bold text-[#5e503f]">임신 시도 기간 (개월 수)</Label>
                    <Input 
                      id="duration" 
                      type="number" 
                      placeholder="예: 8" 
                      value={inputs.duration} 
                      onChange={(e) => setInputs(prev => ({ ...prev, duration: e.target.value }))}
                      className="h-12 rounded-xl border-[#eee] focus:ring-[#d4a373]"
                    />
                  </div>

                  <Button 
                    className="w-full h-14 text-lg font-bold rounded-2xl bg-[#d4a373] hover:bg-[#b08968] shadow-lg mt-4"
                    disabled={!inputs.age || !inputs.amh || !inputs.duration}
                    onClick={calculateResult}
                  >
                    결과 보기
                  </Button>
                </div>
              )}

              {result && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 relative">
                  <Card className="border-none shadow-xl bg-white rounded-3xl overflow-hidden ring-4 ring-[#fff9f2] relative z-10">
                    <CardHeader className="bg-[#5e503f] text-white p-6 text-center relative overflow-hidden">
                      <CardTitle className="text-xl relative z-10">결과 안내</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 text-center space-y-6">
                      <div className="flex flex-col items-center gap-4">
                        <p className="text-base font-medium leading-relaxed text-[#4a4a4a] whitespace-pre-line">
                          <span className="inline-flex items-center gap-2">
                            {result === "A" && "🌿 자연스러운 시도"}
                            {result === "B" && "🌼 세심한 준비"}
                            {result === "C" && "🌷 적극적인 발걸음"}
                            <img src={char2} alt="" className="w-12 h-12 object-contain" />
                          </span>
                          {"\n\n"}
                          {result === "A" && "현재 상태로는 비교적 여유를 가지고,\n배란 시기에 맞춘 자연적인 임신 시도를\n조금 더 이어가볼 수 있는 단계로 보입니다."}
                          {result === "B" && "임신 가능성을 높이기 위해,\n배란 시점을 보다 정확히 맞추는 도움이\n의미가 있을 수 있는 시점입니다.\n배란유도 후 부부관계(TI) 또는\n인공수정(IUI)를 고려해볼 수 있습니다."}
                          {result === "C" && "현재 상태에서는 시간 요소를 함께 고려해,\n보다 적극적인 방법을 생각해볼 시점으로 보입니다.\n시험관 시술(IVF)은 임신 가능성을 높이기 위한\n하나의 선택지가 될 수 있습니다."}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-[#f5f5f5] space-y-4">
                        <Button 
                          className="w-full h-12 rounded-2xl bg-[#5e503f] hover:bg-[#4a3f32] text-white font-bold shadow-md"
                          onClick={() => {
                            setResult(null);
                            setInputs({ age: "", amh: "", duration: "" });
                          }}
                        >
                          다시 입력하기
                        </Button>
                        <Button 
                          onClick={onConsult}
                          variant="outline"
                          className="w-full h-10 rounded-xl bg-white/50 border-[#d4a373]/30 text-[#5e503f] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#fff9f2]"
                        >
                          <MessageCircle size={14} />
                          Dr. Amie에게 온라인 상담 신청하기
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          )}

          {subPage === "methods" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <section className="bg-white p-6 rounded-3xl shadow-sm border border-[#eee]">
                <p className="text-sm text-[#6b705c] leading-relaxed whitespace-pre-line font-medium text-center">
                  개별 상황에 맞는 최선의 시도 방법을 선택하여,{"\n"}건강한 임신 가능성을 높이는 치료 과정들입니다.
                </p>
              </section>

              {[
                {
                  title: "1) Timed Intercourse (TI) : 배란일 맞추기",
                  content: "배란 시기에 맞추어 자연적인 임신을 시도하는 기초적인 방법입니다. 생리 주기가 규칙적인 경우 배란일을 예측하여 부부관계를 가짐으로써 임신 확률을 높입니다. 생리 주기가 불규칙한 경우라면 배란유도제를 복용하여 건강한 난자의 배란을 돕기도 합니다."
                },
                {
                  title: "2) Intrauterine Insemination (IUI) : 인공수정",
                  content: "배란 시기에 맞춰 처리된 정자를 자궁 안으로 직접 주입하여 수정 확률을 높이는 시술입니다. 정자의 이동 거리를 줄여주고 자궁 경부의 장애물을 통과하게 도와주어, 자연 임신보다 성공률을 높입니다. 시험관 시술보다는 신체적 부담이 적어 중간 단계로 많이 고려됩니다."
                },
                {
                  title: "3) In Vitro Fertilization (IVF) : 시험관 시술",
                  content: "난자와 정자를 각각 채취하여 체외에서 수정을 유도한 후, 발달한 배아를 자궁 내로 이식하는 방법입니다. 나팔관 폐쇄, 정자 수 부족 등 자연 임신이 어려운 경우에도 높은 임신율을 기대할 수 있는 적극적인 치료입니다."
                }
              ].map((item, i) => (
                <Card key={i} className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
                  <CardHeader className="p-5 border-b border-[#f5f5f5]">
                    <CardTitle className="text-lg font-bold text-[#d4a373] tracking-tight">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 text-[#6b705c] leading-relaxed whitespace-pre-line text-sm">
                    {item.content}
                    {item.title.includes("IVF") && (
                      <div className="mt-6">
                        <Button 
                          onClick={() => setIsImgZoomed(true)}
                          className="w-full h-auto py-4 px-6 bg-[#fff9f2] hover:bg-[#fff0e0] border-2 border-[#d4a373]/20 rounded-2xl flex flex-col items-center gap-2 group transition-all"
                        >
                          <div className="flex items-center gap-2 text-[#d4a373] font-bold">
                            <Maximize2 size={18} />
                            <span>시험관 과정 설명 이미지 보기</span>
                          </div>
                          <p className="text-xs text-[#b08968] opacity-70">클릭하면 크게 확대해서 보실 수 있습니다</p>
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}

              <div className="px-4 pt-2">
                <Button 
                  onClick={onConsult}
                  variant="outline"
                  className="w-full h-10 rounded-xl bg-white/50 border-[#d4a373]/30 text-[#5e503f] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#fff9f2]"
                >
                  <MessageCircle size={14} />
                  Dr. Amie에게 온라인 상담 신청하기
                </Button>
              </div>

              <AnimatePresence>
                {isImgZoomed && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4"
                    onClick={() => setIsImgZoomed(false)}
                  >
                    <div className="absolute top-6 right-6 z-[101]">
                      <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                        <X size={32} />
                      </Button>
                    </div>
                    <div className="w-full h-full flex items-center justify-center overflow-auto" onClick={(e) => e.stopPropagation()}>
                      <motion.img 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        src={ivfProcessImg} 
                        alt="시험관 시술 진행 과정" 
                        className="max-w-none w-full h-auto cursor-zoom-out"
                        onClick={() => setIsImgZoomed(false)}
                      />
                    </div>
                    <p className="mt-4 text-white/60 text-sm">이미지를 터치하면 닫힙니다</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {subPage === "pgta" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <section className="bg-white p-6 rounded-3xl shadow-sm border border-[#eee]">
                <p className="text-sm leading-relaxed text-[#6b705c] whitespace-pre-line font-medium text-center">
                  PGT-A는 시험관 시술 과정에서 생성된 배아의{"\n"}염색체 수를 확인하는 검사입니다.{"\n"}모든 시험관 시술에서 반드시 필요한 검사는 아니며,{"\n"}특정 상황에서 선택적으로 고려됩니다.
                </p>
              </section>

              <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
                <CardContent className="p-5 space-y-8">
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-[#b08968] border-l-4 border-[#d4a373] pl-3 tracking-tight">이런 경우 논의될 수 있습니다</h4>
                    <div className="space-y-3">
                      {[
                        "반복적인 착상 실패",
                        "반복 유산 경험",
                        "38세 이상에서 시험관 시술을 계획하는 경우"
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 py-1 ml-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#d4a373] shrink-0" />
                          <span className="text-sm text-[#5e503f]">{item}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-[#a39e93] leading-relaxed px-1 pt-1 whitespace-pre-line">
                      나이와 유산, 착상률의 관계는 개인에 따라 다르며,{"\n"}확률이 달라질 수 있다는 점을 참고해 주세요.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-[#b08968] border-l-4 border-[#d4a373] pl-3 tracking-tight">PGT-A에 대한 자주 묻는 오해 3가지</h4>
                    <div className="space-y-3">
                      {[
                        "PGT-A를 하면 반드시 임신이 된다",
                        "정상 배아는 모두 착상된다",
                        "PGT-A는 모든 연령에서 필요하다"
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 py-1 ml-1">
                          <span className="text-red-400 font-bold shrink-0">✕</span>
                          <span className="text-sm text-[#5e503f]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <p className="text-center font-bold text-[#5e503f] bg-white p-6 rounded-3xl shadow-sm border border-[#eee] whitespace-pre-line text-sm">
                “PGT-A는 임신을 보장하는 검사가 아니라,{"\n"}치료 방향을 함께 고민하는 데 도움을 주는 정보입니다.”
              </p>

              <div className="px-4 pt-2">
                <Button 
                  onClick={onConsult}
                  variant="outline"
                  className="w-full h-10 rounded-xl bg-white/50 border-[#d4a373]/30 text-[#5e503f] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#fff9f2]"
                >
                  <MessageCircle size={14} />
                  Dr. Amie에게 온라인 상담 신청하기
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-12 px-8 py-10 text-center opacity-60">
        <p className="text-[10px] text-[#a39e93] leading-relaxed max-w-xs mx-auto whitespace-pre-line">
          이 가이드는 이해를 돕기 위한 자료이며,{"\n"}최종 결정은 진료실에서 충분한 상담 후 이루어집니다.
        </p>
        <p className="text-[10px] text-[#b08968] mt-4 font-medium">
          © 2026 YI.amie.Kim. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
