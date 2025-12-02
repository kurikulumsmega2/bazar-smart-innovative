import { GoogleGenAI } from "@google/genai";
import { StandStats } from "../types";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || ''; // Fallback for safety, though env is expected
const ai = new GoogleGenAI({ apiKey });

export const generateBazarAnalysis = async (stats: StandStats[]): Promise<string> => {
  if (!apiKey) {
    return "API Key belum dikonfigurasi. Silakan hubungi administrator.";
  }

  // Prepare data for the prompt
  const dataSummary = stats.map(s => {
    const avgPkwu = s.pkwuVoteCount > 0 ? (s.pkwuScoreTotal / s.pkwuVoteCount).toFixed(1) : 0;
    const avgCulinary = s.culinaryVoteCount > 0 ? (s.culinaryScoreTotal / s.culinaryVoteCount).toFixed(1) : 0;
    return `- ${s.stand.name} (${s.stand.jurusan}): ${s.publicVotes} Votes (Public), ${avgPkwu} Score (PKWU), ${avgCulinary} Score (Kuliner)`;
  }).join('\n');

  const prompt = `
    Anda adalah asisten cerdas untuk acara "Bazar Gembira SMK Negeri 1 Purbalingga".
    Tema acara: "Dengan Semangat, Kerja keras, Komunikasi, Kolaborasi dan Kreatifitas bekal untuk menggapai sukses di masa depan.".
    
    Berikan analisis singkat, positif, dan menyemangati berdasarkan data perolehan sementara berikut ini. 
    Soroti stand yang memimpin di kategori vote umum, penilaian guru PKWU (Konten), dan guru Kuliner (Rasa).
    Berikan saran umum yang motivatif untuk semua peserta agar meningkatkan aspek inovatif dan kolaboratif mereka.
    Jawab dalam Bahasa Indonesia yang formal namun antusias. Maksimal 3 paragraf.

    Data Statistik Sementara:
    ${dataSummary}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Tidak ada analisis yang dihasilkan.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Maaf, asisten AI sedang sibuk. Coba lagi nanti.";
  }
};