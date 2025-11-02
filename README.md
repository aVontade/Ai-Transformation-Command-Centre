[README.md](https://github.com/user-attachments/files/23292366/README.md)
# AI Transformation Command Center

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-8E75B9?style=for-the-badge&logo=google-gemini&logoColor=white)

An interactive, AI-powered dashboard designed for CEOs and Transformation Leads to navigate their company's transition into the AI economy. This command center provides a holistic view of the transformation journey, focusing on key pillars like strategic vision, culture, communication, and ethical governance.

---

### [**View Live Demo**](https://your-demo-link-here.com) *(demo link placeholder)*

![AI Transformation Dashboard Screenshot](https://storage.googleapis.com/aistudio-o-demos-public/ai_transformation_dashboard_screenshot.png)

## ✨ Core Features

*   **📊 Holistic Dashboard View:** At-a-glance visualization of critical metrics across various domains of AI transformation, from `Vision Alignment` to `AI Model Performance`.
*   **🎛️ Scenario Simulator:** An interactive control panel that allows leaders to adjust KPIs (e.g., psychological safety, budget allocation) to simulate different scenarios and understand potential outcomes.
*   **🤖 AI-Powered Strategic Recommendations:** Utilizes the Google Gemini API to analyze the current dashboard state and generate concise, actionable strategic advice for leadership.
*   **🌐 External Analysis Tool:** Leverages Gemini with Google Search grounding to analyze a company's public website and suggest potential AI integration opportunities, providing an external-in perspective.
*   **🔍 Data Drill-Down:** Clickable modules for `Surveys`, `Feedback`, and `Reports` that open accessible modals to display raw, detailed data, offering deeper insights.
*   **🎨 Customizable Themes:** Includes Dark, Light, and High-Contrast modes to ensure accessibility and user comfort.

## 🛠️ Tech Stack

*   **Frontend:** React, TypeScript
*   **AI Model:** Google Gemini API (`@google/genai`)
*   **Styling:** Tailwind CSS for a utility-first design system.
*   **Data Visualization:** Recharts for creating interactive and responsive charts.
*   **Module System:** ES Modules with an `importmap` for browser-native dependency management (no build step required).

## 🤖 How the AI Works

The dashboard integrates the Gemini API in two key ways:

1.  **Strategic Recommendations:**
    *   The current state of all dashboard metrics (vision alignment, goal progress, etc.) is compiled into a detailed prompt.
    *   This prompt is sent to the `gemini-2.5-flash` model with a specific `responseSchema` requesting a JSON array of recommendations.
    *   The model analyzes the data and returns structured JSON containing three actionable recommendations, which are then displayed in the UI.

2.  **External Website Analysis:**
    *   A user enters a company's URL into the input field in the "Scenario Simulator" section.
    *   A prompt is constructed, instructing the model to act as a consultant, analyze the company via the provided URL, and suggest AI integration strategies.
    *   The request is sent to the `gemini-2.5-flash` model with the `googleSearch` tool enabled.
    *   Gemini uses its search capabilities to gather public information about the company and generates a markdown-formatted report with an overview and actionable opportunities.

## 🚀 Local Development

This project is a static web application and does not require a complex build process.

### Prerequisites

*   A modern web browser (Chrome, Firefox, Safari, Edge).
*   A Google Gemini API key. You can get one from [Google AI Studio](https://aistudio.google.com/).

### Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ai-transformation-dashboard.git
    cd ai-transformation-dashboard
    ```

2.  **Set up your API Key:**
    This application is designed to use an environment variable `process.env.API_KEY` which is typically injected by a hosting environment like Google AI Studio. For local development, you need to provide the key manually.

    *   Find all instances of `process.env.API_KEY` in the code (primarily in `components/DashboardControls.tsx` and `components/StrategicRecommendations.tsx`).
    *   Replace `process.env.API_KEY` with your actual Gemini API key as a string:
        ```typescript
        // Before
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

        // After
        const ai = new GoogleGenAI({ apiKey: "YOUR_GEMINI_API_KEY_HERE" });
        ```
    > **⚠️ Warning:** Do not commit your API key to a public repository. This change should only be for your local testing.

3.  **Serve the application:**
    Since this is a static project, you can serve the `index.html` file using any simple local web server.
    *   **Using Node.js (`serve` package):**
        ```bash
        npx serve .
        ```
    *   **Using Python:**
        ```bash
        # For Python 3
        python -m http.server
        ```
    *   **Using a VS Code Extension:** Extensions like "Live Server" can serve the project with a single click.

    Once the server is running, open your browser and navigate to the provided local URL (e.g., `http://localhost:3000` or `http://localhost:8000`).

## 📂 Project Structure

```
.
├── components/          # Reusable React components
│   ├── charts/          # Recharts wrapper components
│   ├── AboutUsSection.tsx
│   ├── CultureSection.tsx
│   ├── DashboardCard.tsx  # Base card component for all modules
│   ├── DashboardControls.tsx # Scenario simulator & settings
│   ├── MarkdownRenderer.tsx  # Renders Gemini's markdown output
│   ├── Modal.tsx             # Accessible modal component
│   └── ...              # All other dashboard sections
├── constants.tsx        # Mock data, icons, and shared constants
├── types.ts             # TypeScript type definitions
├── App.tsx              # Main application component, orchestrates layout
├── index.html           # HTML entry point, includes importmap and Tailwind CDN
├── index.tsx            # React root renderer
├── metadata.json        # Project metadata for hosting environments
└── README.md            # You are here!
```

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
