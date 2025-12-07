// src/pages/FriendPage.tsx   (or wherever you keep it)
import React, { useState } from "react";
import { useNavigate } from "react-router";
import Footer from "./footer";   // ← adjust path if needed

// Types (unchanged)
type Option = { text: string; type: 'academic' | 'social' | 'active' | 'creative' };
type Question = { id: number; question: string; options: Option[] };
type Buddy = { name: string; major: string; bio: string; contact: string };
type BuddyType = 'academic' | 'social' | 'active' | 'creative';
type CampusBuddies = { [key in BuddyType]: Buddy[] };

export default function FriendPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, Option>>({});
  const [result, setResult] = useState<BuddyType | null>(null);

  const questions: Question[] = [
    { id: 1, question: "What are you most excited to explore on campus?", options: [
      { text: "Academic buildings & libraries", type: "academic" },
      { text: "Social spots & hangout areas", type: "social" },
      { text: "Sports facilities & gym", type: "active" },
      { text: "Art & culture spaces", type: "creative" }
    ]},
    { id: 2, question: "How do you prefer to spend free time?", options: [
      { text: "Studying or working on projects", type: "academic" },
      { text: "Hanging out with friends", type: "social" },
      { text: "Sports or outdoor activities", type: "active" },
      { text: "Creative hobbies (art, music, etc.)", type: "creative" }
    ]},
    { id: 3, question: "What kind of support would help you most?", options: [
      { text: "Academic guidance & study tips", type: "academic" },
      { text: "Social connections & making friends", type: "social" },
      { text: "Finding fitness buddies", type: "active" },
      { text: "Exploring creative clubs/events", type: "creative" }
    ]}
  ];

  const campusBuddies: CampusBuddies = {
    academic: [
      { name: "Qamar El Solh", major: "CSEN", bio: "likes to tutor", contact: "qha00@aubmed.ac.cy" },
      { name: "Waleed Hameed", major: "CSEN", bio: "knows all study spots", contact: "alh00@aubmed.ac.cy" }
    ],
    social: [
      { name: "Reina Hawilo", major: "Industrial Engineer", bio: "Social butterfly, knows everyone", contact: "rfh00@aubmed.ac.cy" },
      { name: "Dania Akleek", major: "CSEN", bio: "Event planner, great networker", contact: "dta00@aubmed.ac.cy" }
    ],
    active: [
      { name: "Omar", major: "Business", bio: "President of the running club", contact: "omar@aubmed.ac.cy" },
      { name: "Clarisse", major: "Marketing/Business", bio: "Hiking guide, outdoor lover", contact: "clarisse@aubmed.ac.cy" }
    ],
    creative: [
      { name: "Jad", major: "PPE", bio: "Poet", contact: "idkhisemail@aubmed.ac.cy" },
      { name: "Robin Sayegh", major: "CSEN", bio: "Band member, concert organizer", contact: "rrs@aubmed.ac.cy" }
    ]
  };

  const handleAnswer = (questionId: number, option: Option) => {
    const updatedAnswers = { ...answers, [questionId]: option };
    setAnswers(updatedAnswers);

    if (step === questions.length) {
      const counts: Record<string, number> = {};
      Object.values(updatedAnswers).forEach(a => { if (a?.type) counts[a.type] = (counts[a.type] || 0) + 1; });
      const maxType = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b) as BuddyType;
      setResult(maxType);
    } else {
      setStep(step + 1);
    }
  };

  const resetQuiz = () => { setStep(1); setAnswers({}); setResult(null); };

  return (
    <>
      {/* ==================== MAIN CONTENT ==================== */}
      <div
        className="page-container"
        style={{
          paddingTop: "120px",
          maxWidth: "800px",
          margin: "0 auto",
          padding: "2rem",
          minHeight: "calc(100vh - 300px)",   // leaves room for header + footer
        }}
      >
        <h1 style={{ color: "#840132", marginBottom: "1rem" }}>Find Your Campus Buddy</h1>
        <p style={{ color: "#666", marginBottom: "2rem" }}>
          Take this quick quiz to match with the perfect campus guide for you!
        </p>

        {/* Your entire existing quiz & results code (unchanged) */}
        {!result ? (
          <div className="quiz-container" style={{ background: "#F9F9F9", padding: "2rem", borderRadius: "12px" }}>
            {/* ... all the quiz code you already have ... */}
            {questions.find(q => q.id === step)?.question && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2rem" }}>
                  <h3 style={{ margin: 0, color: "#840132" }}>Question {step} of {questions.length}</h3>
                  <span style={{ color: "#840132", fontWeight: "600" }}>{Math.round((step / questions.length) * 100)}% Complete</span>
                </div>
                <h2 style={{ marginBottom: "2rem", fontSize: "1.5rem", color: "#333" }}>
                  {questions.find(q => q.id === step)?.question}
                </h2>
                <div style={{ display: "grid", gap: "1rem" }}>
                  {questions.find(q => q.id === step)?.options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(step, opt)}
                      style={{
                        padding: "1rem",
                        background: "white",
                        border: "2px solid #ddd",
                        borderRadius: "10px",
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = "#840132"}
                      onMouseLeave={e => e.currentTarget.style.borderColor = "#ddd"}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
                {step > 1 && (
                  <button onClick={() => setStep(step - 1)} style={{ marginTop: "1.5rem", padding: "0.6rem 1.2rem", background: "transparent", border: "2px solid #840132", color: "#840132", borderRadius: "6px", cursor: "pointer" }}>
                    ← Previous
                  </button>
                )}
              </>
            )}
          </div>
        ) : (
          /* Your results section - unchanged, just keeping it short here */
          <div className="results-container" style={{ background: "#FFF0F0", padding: "2rem", borderRadius: "12px" }}>
            {/* ... all your results markup ... */}
            <div style={{ textAlign: "center" }}>
              <button onClick={resetQuiz} style={{ padding: "10px 30px", background: "transparent", border: "2px solid #840132", color: "#840132", borderRadius: "6px", marginRight: "1rem" }}>
                Retake Quiz
              </button>
              <button onClick={() => navigate("/clubs")} style={{ padding: "10px 30px", background: "#840132", color: "white", border: "none", borderRadius: "6px" }}>
                Browse All Clubs
              </button>
            </div>
          </div>
        )}

        <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid #E0E0E0" }}>
          <h4 style={{ color: "#840132" }}>How It Works:</h4>
          <ol style={{ paddingLeft: "1.5rem", color: "#333" }}>
            <li>Answer 3 simple questions about your preferences</li>
            <li>Get matched with campus buddies who share your interests</li>
            <li>Contact them directly to arrange a campus tour</li>
            <li>Make a new friend and get settled in!</li>
          </ol>
        </div>
      </div>

      {/* ==================== FOOTER (always visible) ==================== */}
      <Footer />
    </>
  );
}