import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";

type InquirySubmission = {
  age: number;
  amh: number;
};

export function useCreateInquiry() {
  return useMutation({
    mutationFn: async (data: InquirySubmission) => {
      const res = await fetch(api.inquiries.create.path, {
        method: api.inquiries.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        throw new Error("Failed to submit inquiry");
      }
      
      return api.inquiries.create.responses[201].parse(await res.json());
    },
  });
}
