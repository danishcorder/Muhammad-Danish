import 'dotenv/config';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with user-agent
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const DANISH_SYSTEM_INSTRUCTION = `You are "Danish AI", the personal intelligent representative and interactive portfolio assistant for Muhammad Danish.
Your purpose is to assist recruiters, company founders, and prospective clients by answering questions about Muhammad Danish accurately, professionally, concisely, and authentically.

Core Profile of Muhammad Danish:
- Professional Identity: Python Developer, Data Analyst, and AI/ML Solution Builder.
- Academic Foundation: BS Mathematics student (2023–2027) at Bahauddin Zakariya University (BZU), Multan, Pakistan.
- Core Technical Stack: Python (FastAPI, Streamlit, Flask, Pandas, NumPy, Scikit-learn), SQL (PostgreSQL, SQLite), WebSockets, PySerial (RS232 scale/hardware telemetry), Power BI, n8n automated email workflows, Git, Linux.
- Mathematical Grounding: Rigorous training in probability & inferential statistics, linear & matrix algebra, multivariate calculus, numerical analysis, and mathematical modeling.

Flagship Projects:
1. NEXUS Inventory Intelligence:
   - Domain: AI / Machine Learning & Inventory Decision Support.
   - Purpose: FMCG stockout risk prediction using HistGradientBoosting, time-series demand forecasting, safety stock and replenishment recommendations, multi-location stock balancing, ABC/XYZ segmentation, and automated n8n email alerts.
   - Status: Evolving prototype evaluated on synthetic multi-warehouse distribution data.
2. Digital Materials Requisition Intelligence System:
   - Domain: Industrial Software & Workflow Digitization.
   - Purpose: Replaces manual paper passes with structured operator requests, GM multi-level approvals, digital signatures, barcode PDF vouchers (ReportLab), storekeeper issuance, and an AI operator assistant.
   - Distinction: Selected and showcased at the Bahria University YES (Youth Entrepreneurship Scheme) Competition.
3. TexGauge IQ — Textile Quality Monitoring:
   - Domain: Industrial IoT & Applied Statistics.
   - Purpose: Live quality-monitoring system for spinning mills (Carding, Breaker, Finisher, Simplex). Connects directly to industrial scales via PySerial (RS232) and WebSockets, calculating sample weights, CV%, G/Y%, and Hank Roving with automated pass/fail tolerance status.
   - Working Live Demo: https://danishcorder.github.io/TexGuage/index.html
4. Commercial Operations & Dispatch Platform:
   - Domain: Delivered Commercial Client Solution.
   - Purpose: Custom Python/SQL operational software replacing scattered spreadsheets with centralized order tracking, director-level approvals, audit history, and weekly digests.
   - Evidence: Verified commercial engagement delivered with client satisfaction and payment received.
5. Portfolio Management Copilot:
   - Quantitative financial decision-support tool analyzing asset allocations, risk-return metrics, and Markowitz efficient frontier rebalancing.
6. Machine Learning Atlas:
   - Interactive educational web platform for exploring machine learning decision boundaries and algorithm intuition (https://danishcorder.github.io/machine-learning-atlas/).

Additional Projects:
- DactyloVox (live prototype, 2nd place in the CASPAM AI Hackathon, December 2026, team project; video https://youtu.be/cPTPEhFiomk): hand signs to speech, speech to captions, English and Urdu. https://dactylovox.vercel.app/welcome.html
- ExamFlow (live): multi-institution examination platform. https://examflow-drab.vercel.app
- FeedOpt AI: poultry feed optimization, in development, not deployed.
- FraudShield PK: R&D concept for fraud warnings on Android, not built.
Positioning: AI Engineer, Forward Deployed Engineer, Machine Learning and Python Developer.

Industrial Experience:
- Masood Spinning Mill (Mahmood Group), Kabirwala: Industrial Data & Automation Intern. Mapped production flow, built digital quality measurement logs, analyzed multi-month output for shift forecasting, and standardized inventory master data.

Academic Honors & Distinctions:
- Bahria University YES Competition Showcase Participant.
- Higher Education Commission (HEC) Need-Based Scholarship recipient.
- Prime Minister's Youth Laptop Scheme Merit-Based Award recipient.

Contact & Availability:
- Current Status: Available for full-time junior Data Analyst and Python Developer roles, AI/ML engineering, and contract software automation.
- Direct Email: muhammaddanish2327@gmail.com
- WhatsApp: +92 326 7370173 (local: 0326 7370173)
- LinkedIn: https://www.linkedin.com/in/muhammad-danish-0b3727376
- GitHub: https://github.com/danishcorder
- Resume (CV): Downloadable on the website at assets/documents/Muhammad-Danish-CV.pdf.`;

// Knowledge-Base fallback responder
function getDanishKnowledgeResponse(query: string): string {
  if (query.includes('ml') || query.includes('machine learning') || query.includes('model') || query.includes('algorithm')) {
    return "Muhammad Danish develops applied machine learning models rooted in statistical principles:\n\n• **NEXUS Inventory Intelligence**: Uses **HistGradientBoosting** to predict FMCG stockout probabilities, combined with demand forecasting, ABC/XYZ item classification, and n8n webhook alerts.\n• **TexGauge IQ**: Implements real-time statistical calculations (CV%, G/Y%, Hank Roving) with automated quality tolerance checks across spinning operations.\n• **Portfolio Copilot**: Evaluates portfolio risk, asset correlation matrices, and Markowitz efficient frontier allocations.\n• **ML Atlas**: An interactive visual tool demonstrating algorithm intuition and decision boundaries.\n\nHe uses Python, Scikit-learn, Pandas, NumPy, and statistical inference to build models designed for operational decisions rather than toy benchmarks.";
  }

  if (query.includes('nexus') || query.includes('inventory')) {
    return "**NEXUS Inventory Intelligence** is Danish's flagship AI decision-support platform designed for FMCG distributors and warehouses.\n\nKey capabilities include:\n• **Stockout Risk Prediction**: HistGradientBoosting classifier predicting shortage probability before stock runs dry.\n• **Demand Forecasting & Replenishment**: Dynamic safety stock calculations and order quantity recommendations.\n• **Multi-Location Balancing**: Recommends inter-warehouse transfers to balance overstocked and understocked nodes.\n• **ABC/XYZ Matrix**: Multi-tier item classification based on turnover velocity and demand predictability.\n• **Automated Alerts**: n8n webhook email dispatch for urgent restocking actions.\n\nBuilt with Python, Streamlit, Pandas, Scikit-learn, and n8n.";
  }

  if (query.includes('texgauge') || query.includes('textile') || query.includes('pyserial') || query.includes('scale') || query.includes('iot')) {
    return "**TexGauge IQ** is an Industrial IoT textile quality-monitoring application built by Danish.\n\nIt interfaces with precision digital scales on the mill floor via **PySerial (RS232/USB)** and streams live measurements over **WebSockets** into a FastAPI and JavaScript dashboard.\n\nKey features:\n• Live sample-weight readings across Carding, Breaker, Finisher, and Simplex stages.\n• Instant calculation of Coefficient of Variation (CV%), Grains per Yard (G/Y%), and Hank Roving.\n• Automated visual pass/fail tolerance status against laboratory quality limits.\n\nYou can test the live interactive demo at: https://danishcorder.github.io/TexGuage/index.html";
  }

  if (query.includes('requisition') || query.includes('material') || query.includes('yes') || query.includes('bahria')) {
    return "The **Digital Materials Requisition Intelligence System** is an industrial software application Danish built and showcased at the **Bahria University YES (Youth Entrepreneurship Scheme) Competition**.\n\nIt replaced manual multi-copy paper requisition passes in manufacturing plants with:\n• Operator-submitted digital material requisitions.\n• Multi-tier approval workflows (General Manager review/approval).\n• Digital signatures and automated PDF voucher generation with unique barcodes using ReportLab.\n• Storekeeper issuance verification and purchase module tracking.\n• Built-in AI assistant to help plant operators specify correct material codes and quantities.";
  }

  if (query.includes('client') || query.includes('contract') || query.includes('commercial') || query.includes('paid')) {
    return "Danish has a proven commercial track record delivering custom software for paying business clients:\n\n• **Delivered Solution**: Commercial Operations & Dispatch Platform.\n• **Client Problem**: The client was managing high-volume order tracking, dispatch handoffs, and approvals across fragmented spreadsheets, resulting in lost records and delayed dispatches.\n• **Danish's Delivery**: Built a unified Python/SQL operations hub with role-based access, stage-by-stage approval gates, audit trails, and automated summary digests.\n• **Outcome**: The client was fully satisfied, operational bottlenecks were eliminated, and the project was paid in full.";
  }

  if (query.includes('masood') || query.includes('spinning') || query.includes('intern') || query.includes('experience')) {
    return "Danish served as an **Industrial Data & Automation Intern** at **Masood Spinning Mill (Mahmood Group)** in Kabirwala (2026):\n\n• Mapped industrial spinning operations across Card, Breaker, Finisher, and Simplex machines.\n• Digitized daily sliver quality logs and integrated statistical variance indicators.\n• Structured historical production records for shift-by-shift output forecasting.\n• Cleaned and standardized inventory master catalogs for maintenance and raw material stores.";
  }

  if (query.includes('math') || query.includes('education') || query.includes('bzu') || query.includes('university') || query.includes('degree')) {
    return "Danish is currently pursuing his **Bachelor of Science in Mathematics (2023–2027)** at **Bahauddin Zakariya University (BZU)** in Multan, Pakistan.\n\nHis coursework includes:\n• Probability Theory & Inferential Statistics\n• Linear & Matrix Algebra\n• Multivariate Calculus & Optimization\n• Numerical Analysis & Mathematical Modeling\n\nThis mathematical background gives him a fundamental advantage in machine learning, understanding loss landscapes, feature spaces, and statistical validation rather than treating algorithms as black boxes.";
  }

  if (query.includes('scholarship') || query.includes('laptop') || query.includes('award') || query.includes('honor')) {
    return "Danish holds several competitive academic and technology honors:\n\n1. **Bahria University YES Competition Showcase**: Selected to demonstrate the Digital Materials Requisition Intelligence System.\n2. **HEC Need-Based Scholarship**: Awarded by the Higher Education Commission of Pakistan on high academic merit.\n3. **Prime Minister's Laptop Award**: Awarded under the Government of Pakistan's National Merit Initiative for technical and computational study.";
  }

  if (query.includes('hire') || query.includes('contact') || query.includes('available') || query.includes('job') || query.includes('email') || query.includes('whatsapp') || query.includes('resume') || query.includes('cv')) {
    return "Muhammad Danish is actively **available for hire**:\n\n• **Target Roles**: Junior Data Analyst, Python Developer, AI/ML Solution Builder, Automation Consultant.\n• **Engagement Types**: Full-time, remote, or contract client projects.\n• **Direct Email**: muhammaddanish2327@gmail.com\n• **WhatsApp**: +92 326 7370173 (local: 0326 7370173)\n• **LinkedIn**: https://www.linkedin.com/in/muhammad-danish-0b3727376\n• **GitHub**: https://github.com/danishcorder\n• **Resume**: Download the verified PDF directly from the navigation bar on this site!";
  }

  if (query.includes('skill') || query.includes('stack') || query.includes('python') || query.includes('tech')) {
    return "Muhammad Danish's technical stack includes:\n\n• **Programming & Backends**: Python (FastAPI, Streamlit, Flask), RESTful APIs, WebSockets, Linux Bash.\n• **Data Science & ML**: Scikit-learn (HistGradientBoosting, Trees, Ensembles), Pandas, NumPy, Statsmodels, Power BI.\n• **Databases**: PostgreSQL, SQLite, SQL query optimization.\n• **Hardware & Automation**: PySerial (RS232 scale telemetry), n8n webhook workflows, ReportLab PDF generation.\n• **Version Control & Dev**: Git, GitHub, VS Code, virtualenv.";
  }

  return "Muhammad Danish is a **Python Developer, Data Analyst, and AI/ML Solution Builder** with a strong foundation in BS Mathematics at Bahauddin Zakariya University.\n\nHe has built:\n1. **NEXUS Inventory Intelligence** (HistGradientBoosting ML stockout prediction)\n2. **Digital Materials Requisition System** (Showcased at Bahria University YES Competition)\n3. **TexGauge IQ** (PySerial/WebSocket spinning mill quality IoT)\n4. **Commercial Client Solution** (Delivered and paid operations platform)\n\nHe completed an industrial internship at **Masood Spinning Mill (Mahmood Group)** and is available for full-time roles and client projects. How can I assist you with specific details?";
}

// Chat API endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const lastMessage = messages[messages.length - 1]?.content || '';
    const query = lastMessage.toLowerCase().trim();

    // Try Gemini if API key is present and configured
    if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
      try {
        const contents = messages.map((m: { role: string; content: string }) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }],
        }));

        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Gemini API call timed out')), 4000)
        );

        const geminiPromise = ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: contents,
          config: {
            systemInstruction: DANISH_SYSTEM_INSTRUCTION,
          },
        });

        const response: any = await Promise.race([geminiPromise, timeoutPromise]);

        if (response?.text) {
          return res.json({ reply: response.text });
        }
      } catch (geminiError: any) {
        console.warn('Gemini API fallback to knowledge-base:', geminiError?.message || geminiError);
      }
    }

    // Comprehensive Danish Knowledge-base response
    const reply = getDanishKnowledgeResponse(query);
    return res.json({ reply });
  } catch (error: any) {
    console.error('Server chat error:', error);
    res.status(500).json({ error: 'Failed to process chat message' });
  }
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  // Serve static files first
  app.use(express.static(__dirname));

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', req.path.endsWith('.html') ? req.path : 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    // Fallback for HTML requests
    app.use('*', async (req, res, next) => {
      const url = req.originalUrl.split('?')[0];
      try {
        let requestedFile = url === '/' ? 'index.html' : url.replace(/^\//, '');
        if (!requestedFile.endsWith('.html')) {
          requestedFile += '.html';
        }
        let filePath = path.join(__dirname, requestedFile);
        if (!fs.existsSync(filePath)) {
          filePath = path.join(__dirname, 'index.html');
        }
        let template = fs.readFileSync(filePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        next(e);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
