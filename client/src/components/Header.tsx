import { Activity } from "lucide-react";

export function Header() {
  return (
    <header className="pt-8 pb-6 px-6 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary/20 to-primary/5 flex items-center justify-center mb-4 shadow-inner ring-4 ring-white">
        <Activity className="w-8 h-8 text-primary" strokeWidth={2.5} />
      </div>
      <h1 className="text-3xl text-gray-800 leading-tight">
        난임 치료<br />
        <span className="text-primary">선택 가이드</span>
      </h1>
      <p className="mt-2 text-muted-foreground text-sm font-medium">
        간단한 수치 입력으로 알아보는<br />나의 난소 건강 상태
      </p>
    </header>
  );
}
