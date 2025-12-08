import { useState } from "react";
import { useNavigate } from "react-router";

// Define types for better type safety
type Option = {
  text: string;
  type: 'academic' | 'social' | 'active' | 'creative';
};

type Question = {
  id: number;
  question: string;
  options: Option[];
};

type Buddy = {
  name: string;
  major: string;
  bio: string;
  contact: string;
};

type BuddyType = 'academic' | 'social' | 'active' | 'creative';

type CampusBuddies = {
  [key in BuddyType]: Buddy[];
};

export default function FriendPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, Option>>({});
  const [result, setResult] = useState<BuddyType | null>(null);

  const questions: Question[] = [
    {
      id: 1,
      question: "What are you most excited to explore on campus?",
      options: [
        { text: "Academic buildings & libraries", type: "academic" },
        { text: "Social spots & hangout areas", type: "social" },
        { text: "Sports facilities & gym", type: "active" },
        { text: "Art & culture spaces", type: "creative" }
      ]
    },
    {
      id: 2,
      question: "How do you prefer to spend free time?",
      options: [
        { text: "Studying or working on projects", type: "academic" },
        { text: "Hanging out with friends", type: "social" },
        { text: "Sports or outdoor activities", type: "active" },
        { text: "Creative hobbies (art, music, etc.)", type: "creative" }
      ]
    },
    {
      id: 3,
      question: "What kind of support would help you most?",
      options: [
        { text: "Academic guidance & study tips", type: "academic" },
        { text: "Social connections & making friends", type: "social" },
        { text: "Finding fitness buddies", type: "active" },
        { text: "Exploring creative clubs/events", type: "creative" }
      ]
    }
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

    const isLastQuestion = step === questions.length;
    
    if (!isLastQuestion) {
      setStep(step + 1);
    }
    
    if (isLastQuestion) {
      const counts: Record<string, number> = {};
      
      Object.values(updatedAnswers).forEach(answer => {
        if (answer && answer.type) {
          counts[answer.type] = (counts[answer.type] || 0) + 1;
        }
      });
      
      const maxType = Object.keys(counts).reduce((a, b) => 
        counts[a] > counts[b] ? a : b
      ) as BuddyType;
      
      setResult(maxType);
    }
  };

  const resetQuiz = () => {
    setStep(1);
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="page-container" style={{ 
      paddingTop: "120px", 
      maxWidth: "800px", 
      margin: "0 auto",
      padding: "2rem",
      minHeight: "80vh"
    }}>
      <h1 style={{ color: "#840132", marginBottom: "1rem" }}>Find Your Campus Buddy</h1>
      <p style={{ color: "#666", marginBottom: "2rem" }}>
        Take this quick quiz to match with the perfect campus guide for you!
      </p>

      {!result ? (
        <div className="quiz-container" style={{ background: "#F9F9F9", padding: "2rem", borderRadius: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2rem" }}>
            <h3 style={{ margin: "0", color: "#840132" }}>Question {step} of {questions.length}</h3>
            <span style={{ color: "#840132", fontWeight: "600" }}>{Math.round((step-1)/questions.length*100)}% Complete</span>
          </div>
          
          <h2 style={{ marginBottom: "2rem", fontSize: "1.5rem", color: "#333" }}>
            {questions.find(q => q.id === step)?.question}
          </h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {questions.find(q => q.id === step)?.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(step, option)}
                style={{
                  padding: "1rem 1.5rem",
                  background: "white",
                  border: "2px solid #E0E0E0",
                  borderRadius: "8px",
                  textAlign: "left",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  color: "#333"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#840132";
                  e.currentTarget.style.background = "#FFF0F0";
                  e.currentTarget.style.color = "#840132";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#E0E0E0";
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.color = "#333";
                }}
              >
                {option.text}
              </button>
            ))}
          </div>

          <div style={{ marginTop: "2rem", display: "flex", justifyContent: "space-between" }}>
            {step > 1 && (
              <button 
                onClick={() => setStep(step - 1)}
                style={{
                  padding: "10px 20px",
                  background: "transparent",
                  border: "2px solid #840132",
                  color: "#840132",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600"
                }}
              >
                ← Previous
              </button>
            )}
            <div></div>
          </div>
        </div>
      ) : (
        <div className="results-container" style={{ background: "#FFF0F0", padding: "2rem", borderRadius: "12px" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div style={{
              width: "80px",
              height: "80px",
              background: "#840132",
              color: "white",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              margin: "0 auto 1rem"
            }}>
              ✓
            </div>
            <h2 style={{ color: "#840132" }}>Perfect Match Found!</h2>
            <p style={{ color: "#666" }}>Based on your answers, we recommend:</p>
          </div>

          <h3 style={{ color: "#840132", marginBottom: "1rem" }}>Your Campus Buddy Matches:</h3>
          
          <div style={{ display: "grid", gap: "1.5rem", marginBottom: "2rem" }}>
            {campusBuddies[result]?.map((buddy, index) => (
              <div key={index} style={{
                background: "white",
                padding: "1.5rem",
                borderRadius: "10px",
                border: "2px solid #FFCCCC"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{
                    width: "50px",
                    height: "50px",
                    background: "#FFF0F0",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    color: "#840132"
                  }}>
                    {buddy.name.charAt(0)}
                  </div>
                  <div>
                    <h4 style={{ margin: "0", color: "#333" }}>{buddy.name}</h4>
                    <p style={{ margin: "0", color: "#666" }}>{buddy.major}</p>
                  </div>
                </div>
                
                <p style={{ marginBottom: "1rem", color: "#333" }}>{buddy.bio}</p>
                
                {/* EMAIL WRITTEN OUT - NO BUTTON */}
                <div style={{
                  width: "100%",
                  padding: "10px",
                  background: "#FFF0F0",
                  border: "1px solid #FFCCCC",
                  borderRadius: "6px",
                  fontWeight: "600",
                  textAlign: "center",
                  marginTop: "1rem"
                }}>
                  <strong>Contact:</strong> {buddy.contact} || <strong>Major:</strong> {buddy.major}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              onClick={resetQuiz}
              style={{
                padding: "10px 30px",
                background: "transparent",
                border: "2px solid #840132",
                color: "#840132",
                borderRadius: "6px",
                fontWeight: "600",
                cursor: "pointer",
                marginRight: "1rem"
              }}
            >
              Retake Quiz
            </button>
            <button
              onClick={() => navigate("/clubs")}
              style={{
                padding: "10px 30px",
                background: "#840132",
                color: "white",
                border: "none",
                borderRadius: "6px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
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
  );
}