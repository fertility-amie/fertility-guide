
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid input", 
          details: err.errors 
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.guides.list.path, async (_req, res) => {
    const guides = await storage.getGuides();
    res.json(guides);
  });

  return httpServer;
}

export async function seedInitialGuides(): Promise<void> {
  const existingGuides = await storage.getGuides();
  if (existingGuides.length === 0) {
    const initialGuides = [
      {
        order: 1,
        category: "현재 상태 확인",
        title: "임신을 준비하기 전, 현재 상태를 확인합니다",
        content: "임신 가능성은 하나의 검사나 수치로 결정되지 않습니다. 이 단계는 가능/불가능을 나누기 위한 것이 아니라, 어떤 방법을 언제까지 시도할지 정하기 위한 과정입니다."
      },
      {
        order: 2,
        category: "시도 방법",
        title: "임신을 시도하는 방법들",
        content: "1) Timed Intercourse: 배란 시기에 맞춘 자연 임신 시도\n2) IUI: 배란 유도 후 정자 직접 주입\n3) IVF: 난자 채취 후 체외 수정 및 배아 이식 (그림 설명 예정)"
      },
      {
        order: 3,
        category: "진료실 확인 사항",
        title: "진료실에서 함께 확인해야 하는 부분들",
        content: "단순 횟수 늘리기보다 원인 확인이 중요합니다. PCOS, 자궁내막증, 근종/용종, 남성 요인, 나팔관 상태 등을 진료실에서 상황에 맞게 확인하게 됩니다."
      },
      {
        order: 4,
        category: "추가 검사",
        title: "배아에 대해 추가로 확인할 수 있는 검사 (PGT-A)",
        content: "PGT-A는 배아의 염색체 수를 확인하는 검사입니다. 모든 환자에게 필요한 것은 아닙니다. 반복 착상 실패, 반복 유산, 38세 이상 시술 시 고려될 수 있습니다."
      }
    ];
    for (const g of initialGuides) {
      await storage.createGuide(g);
    }
  }
}
