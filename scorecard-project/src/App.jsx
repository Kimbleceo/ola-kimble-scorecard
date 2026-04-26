import { useState, useEffect } from "react";

const PHASES = [
  {
    id: 1,
    name: "Clarity",
    description: "Do you know what done looks like?",
    questions: [
      "Every service I offer has a written definition of what a completed, successfully delivered engagement looks like.",
      "I know which types of clients to accept and which to decline, and those criteria are written down somewhere I can refer to.",
      "Every active project or client engagement has a specific, written finish line before the work begins.",
      "I can describe in writing what my business will look and feel like in 90 days if things go according to plan.",
    ],
  },
  {
    id: 2,
    name: "Capacity",
    description: "Do you build from your real available margins?",
    questions: [
      "I have mapped my real available hours for my business each week — not my ideal schedule, but the windows that actually exist after the day job and family responsibilities.",
      "When I plan what I will build or deliver this week, I start from my actual available time rather than what I wish I had.",
      "I have a designed weekly rhythm for my business that protects time for both client delivery and foundation-building work.",
      "My income-producing activities for each week are named and protected before other demands fill the available margins.",
    ],
  },
  {
    id: 3,
    name: "Blueprint",
    description: "Does your process exist outside your head?",
    questions: [
      "The process for delivering my primary service — from first contact to final deliverable — is documented in writing and does not require me to explain it from scratch each time.",
      "If I had to hand off a client engagement to someone else, there is a written process they could follow without calling me for every step.",
      "Every client I work with receives a consistent experience because the steps are designed and documented, not improvised each time.",
      "I have a client folder or file structure that organizes every engagement the same way, and I could find any client document within 60 seconds.",
    ],
  },
  {
    id: 4,
    name: "Drive",
    description: "Does your business move without you directing every step?",
    questions: [
      "I have a designed weekly review or check-in with myself that happens on a consistent day and time — not when I get around to it.",
      "There is a clear order of operations for my business week: I know what gets done first when my available margin is limited.",
      "My business decisions — what to take on, what to defer, what to decline — are made from a written set of criteria, not from how I feel that day.",
      "I track whether I completed my most important income-producing activities each week, and I can tell you how last week went right now.",
    ],
  },
  {
    id: 5,
    name: "Close",
    description: "Does every week end with a capture or trail off?",
    questions: [
      "Every client engagement ends with a documented close — a final capture of what was delivered, what was decided, and what the client needs to do next.",
      "At the end of each week I spend time capturing what was completed, what was decided, and what the first action is for the following Monday.",
      "When I sit down to work on a Monday morning, I have a written record of where I left off that means I do not spend the first hour reconstructing context.",
      "The knowledge of how my business runs — the processes, the decisions, the client patterns — is documented somewhere it would survive if I were unavailable for two weeks.",
    ],
  },
  {
    id: 6,
    name: "Advance",
    description: "Do you have a designed forward plan?",
    questions: [
      "I have a written 90-day plan for my business that names specific outcomes, not just general intentions.",
      "I know which parts of my operating system are currently the highest-priority gaps and I have a first action for each one.",
      "I have a designed sustainment plan: a minimum viable version of my business that keeps running consistently even when life gets full.",
      "I know what it will take to bring in a contractor or VA when I am ready, and I have at least begun designing what that structure looks like.",
    ],
  },
];

const ANSWERS = [
  { label: "This does not exist in my business.", value: 1 },
  { label: "I have thought about this but it is not designed or documented.", value: 2 },
  { label: "This exists, is written down, and actually runs.", value: 3 },
];

const RESULTS = {
  clarity: {
    gap: "Clarity Gap",
    phase: "Phase 1 — Clarity",
    headline: "Your foundation starts with clarity.",
    body: "You have the business. The clients are real. The revenue is real. But the finish lines have never been written. Every service, every project, every initiative starts without a documented definition of what done looks like. That is the gap the operating system needs to close first.",
    payoff: "After one session you will know exactly what to build first — and what done looks like for every offer you have.",
    offer: "Operating System Strategy Session",
    cta: "Book Your Strategy Session",
    color: "#8B1A1A",
  },
  blueprint: {
    gap: "Blueprint Gap",
    phase: "Phase 3 — Blueprint",
    headline: "Everything you know needs to get out of your head.",
    body: "You have clarity on what you are building. The process is real. The results are real. The problem is that none of it exists anywhere outside your memory. Every new client is essentially a new build. Every delegation attempt fails because there is nothing to hand off.",
    payoff: "After the Foundation Sprint your process is documented, your client experience is consistent, and delegation becomes possible for the first time.",
    offer: "Foundation Sprint",
    cta: "Apply for the Foundation Sprint",
    color: "#176655",
  },
  drive: {
    gap: "Drive and Close Gap",
    phase: "Phases 4 and 5 — Drive and Close",
    headline: "The business is moving. Nothing is holding it together.",
    body: "You have built more than most founders give themselves credit for. The process exists in some form. But the accountability structure that keeps it moving — and the close routine that makes it compound — those are the missing pieces. Monday still starts from scratch.",
    payoff: "After the Foundation Sprint Monday starts where Friday ended — and the business moves without you directing every step.",
    offer: "Foundation Sprint",
    cta: "Apply for the Foundation Sprint",
    color: "#7A5C1E",
  },
  delegation: {
    gap: "Delegation Gap",
    phase: "Phase 6 — Advance",
    headline: "You are ready to bring in help. Almost.",
    body: "Your foundation is further along than most founders I work with. The clarity is there. The process exists. The accountability structure is in place. But you are at capacity and every time you think about bringing someone in, you realize there is nothing documented for them to step into.",
    payoff: "After the Contractor Readiness Intensive a hire produces relief instead of chaos — because there is a structure to step into.",
    offer: "Contractor Readiness Intensive",
    cta: "Book a Discovery Call",
    color: "#1A3A4A",
  },
};

const QUALIFYING = [
  "My business is currently generating consistent revenue from clients I serve.",
  "I am building this business while also working a full-time job or carrying significant family responsibilities.",
  "I have been operating this business for at least six months.",
];

export default function Scorecard() {
  const [screen, setScreen] = useState("intro"); // intro | qualifying | questions | result | not-ready
  const [qualAnswers, setQualAnswers] = useState({});
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [scores, setScores] = useState({ 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] });
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const currentPhase = PHASES[phaseIndex];
  const currentQuestion = currentPhase?.questions[questionIndex];
  const totalQuestions = 22;
  const answeredCount = Object.values(scores).flat().length;
  const progress = Math.round((answeredCount / totalQuestions) * 100);

  function calculateResult() {
    const phaseScores = {};
    for (let i = 1; i <= 6; i++) {
      const s = scores[i];
      phaseScores[i] = s.length > 0 ? s.reduce((a, b) => a + b, 0) : 0;
    }
    const minScore = Math.min(...Object.values(phaseScores));
    const lowestPhases = Object.keys(phaseScores).filter(
      (k) => phaseScores[k] === minScore
    ).map(Number);
    const lowest = lowestPhases[0];
    if (lowest <= 2) return "clarity";
    if (lowest === 3) return "blueprint";
    if (lowest <= 5) return "drive";
    return "delegation";
  }

  function handleAnswer(value) {
    if (animating) return;
    setSelected(value);
    setAnimating(true);
    setTimeout(() => {
      const newScores = { ...scores };
      newScores[currentPhase.id] = [...newScores[currentPhase.id], value];
      setScores(newScores);
      const isLastQuestion = questionIndex === currentPhase.questions.length - 1;
      const isLastPhase = phaseIndex === PHASES.length - 1;
      if (isLastQuestion && isLastPhase) {
        const r = calculateResultFromScores(newScores);
        setResult(r);
        setScreen("email");
      } else if (isLastQuestion) {
        setPhaseIndex(phaseIndex + 1);
        setQuestionIndex(0);
      } else {
        setQuestionIndex(questionIndex + 1);
      }
      setSelected(null);
      setAnimating(false);
    }, 400);
  }

  function calculateResultFromScores(s) {
    const phaseScores = {};
    for (let i = 1; i <= 6; i++) {
      phaseScores[i] = s[i].length > 0 ? s[i].reduce((a, b) => a + b, 0) : 0;
    }
    const minScore = Math.min(...Object.values(phaseScores));
    const lowest = Object.keys(phaseScores).filter(
      (k) => phaseScores[k] === minScore
    ).map(Number)[0];
    if (lowest <= 2) return "clarity";
    if (lowest === 3) return "blueprint";
    if (lowest <= 5) return "drive";
    return "delegation";
  }

  function handleQualifying() {
    if (qualAnswers[0] === false) {
      setScreen("not-ready");
    } else {
      setScreen("questions");
    }
  }

  const res = result ? RESULTS[result] : null;

  const styles = {
    app: {
      minHeight: "100vh",
      background: "#0F1F2E",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#FAF9F7",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 24px",
    },
    container: {
      maxWidth: "680px",
      width: "100%",
      margin: "0 auto",
    },
    logo: {
      fontSize: "13px",
      letterSpacing: "3px",
      textTransform: "uppercase",
      color: "#7A5C1E",
      fontFamily: "'Arial', sans-serif",
      fontWeight: "700",
      marginBottom: "64px",
      textAlign: "center",
    },
    eyebrow: {
      fontSize: "10px",
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: "#7A5C1E",
      fontFamily: "'Arial', sans-serif",
      fontWeight: "700",
      marginBottom: "20px",
    },
    headline: {
      fontSize: "clamp(28px, 4vw, 48px)",
      fontWeight: "700",
      lineHeight: "1.1",
      color: "#FAF9F7",
      marginBottom: "24px",
    },
    body: {
      fontSize: "18px",
      lineHeight: "1.7",
      color: "rgba(250,249,247,0.65)",
      marginBottom: "40px",
    },
    btn: {
      background: "#8B1A1A",
      color: "#FAF9F7",
      border: "none",
      padding: "18px 40px",
      fontSize: "11px",
      letterSpacing: "2.5px",
      textTransform: "uppercase",
      fontFamily: "'Arial', sans-serif",
      fontWeight: "700",
      cursor: "pointer",
      borderRadius: "0",
      transition: "filter 200ms ease",
      display: "inline-block",
    },
    btnSecondary: {
      background: "transparent",
      color: "rgba(250,249,247,0.5)",
      border: "1px solid rgba(250,249,247,0.2)",
      padding: "14px 32px",
      fontSize: "11px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      fontFamily: "'Arial', sans-serif",
      cursor: "pointer",
      borderRadius: "0",
    },
    rule: {
      width: "48px",
      height: "1px",
      background: "#7A5C1E",
      margin: "40px 0",
      opacity: "0.6",
    },
    phaseBar: {
      display: "flex",
      gap: "6px",
      marginBottom: "48px",
    },
    phaseDot: (active, done) => ({
      flex: 1,
      height: "2px",
      background: done ? "#7A5C1E" : active ? "#8B1A1A" : "rgba(250,249,247,0.15)",
      transition: "background 300ms ease",
      borderRadius: "1px",
    }),
    questionCard: {
      marginBottom: "32px",
    },
    phaseLabel: {
      fontSize: "10px",
      letterSpacing: "3px",
      textTransform: "uppercase",
      color: "#7A5C1E",
      fontFamily: "'Arial', sans-serif",
      fontWeight: "700",
      marginBottom: "16px",
    },
    question: {
      fontSize: "clamp(18px, 2.5vw, 24px)",
      lineHeight: "1.4",
      color: "#FAF9F7",
      fontWeight: "700",
      marginBottom: "32px",
    },
    answerBtn: (isSelected) => ({
      display: "block",
      width: "100%",
      textAlign: "left",
      background: isSelected ? "rgba(139,26,26,0.15)" : "rgba(250,249,247,0.04)",
      border: isSelected ? "1px solid #8B1A1A" : "1px solid rgba(250,249,247,0.1)",
      color: isSelected ? "#FAF9F7" : "rgba(250,249,247,0.75)",
      padding: "18px 24px",
      fontSize: "16px",
      lineHeight: "1.5",
      fontFamily: "'Georgia', serif",
      cursor: "pointer",
      borderRadius: "0",
      marginBottom: "10px",
      transition: "all 180ms ease",
    }),
    answerLabel: {
      fontSize: "10px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      fontFamily: "'Arial', sans-serif",
      color: "#7A5C1E",
      marginRight: "12px",
      fontWeight: "700",
    },
    progressRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "48px",
    },
    progressTrack: {
      flex: 1,
      height: "1px",
      background: "rgba(250,249,247,0.1)",
      marginRight: "16px",
      position: "relative",
    },
    progressFill: {
      position: "absolute",
      left: 0,
      top: 0,
      height: "100%",
      background: "#8B1A1A",
      transition: "width 400ms ease",
    },
    progressText: {
      fontSize: "11px",
      color: "rgba(250,249,247,0.35)",
      fontFamily: "'Arial', sans-serif",
      letterSpacing: "1px",
      whiteSpace: "nowrap",
    },
    resultAccent: {
      width: "4px",
      height: "48px",
      background: res?.color || "#8B1A1A",
      marginBottom: "32px",
    },
    resultGap: {
      fontSize: "11px",
      letterSpacing: "3px",
      textTransform: "uppercase",
      fontFamily: "'Arial', sans-serif",
      fontWeight: "700",
      marginBottom: "12px",
    },
    resultHeadline: {
      fontSize: "clamp(24px, 3.5vw, 40px)",
      fontWeight: "700",
      lineHeight: "1.15",
      marginBottom: "28px",
      color: "#FAF9F7",
    },
    resultBody: {
      fontSize: "17px",
      lineHeight: "1.7",
      color: "rgba(250,249,247,0.65)",
      marginBottom: "28px",
    },
    payoffBox: {
      borderLeft: `3px solid ${res?.color || "#8B1A1A"}`,
      paddingLeft: "20px",
      marginBottom: "40px",
    },
    payoff: {
      fontSize: "18px",
      fontStyle: "italic",
      color: "#FAF9F7",
      lineHeight: "1.6",
    },
    battleCry: {
      fontSize: "13px",
      fontStyle: "italic",
      color: "#7A5C1E",
      textAlign: "center",
      marginTop: "48px",
      letterSpacing: "0.5px",
    },
    input: {
      display: "block",
      width: "100%",
      background: "rgba(250,249,247,0.05)",
      border: "1px solid rgba(250,249,247,0.15)",
      color: "#FAF9F7",
      padding: "16px 20px",
      fontSize: "16px",
      fontFamily: "'Georgia', serif",
      borderRadius: "0",
      marginBottom: "12px",
      outline: "none",
      boxSizing: "border-box",
    },
    qualCard: {
      background: "rgba(250,249,247,0.04)",
      border: "1px solid rgba(250,249,247,0.1)",
      padding: "24px",
      marginBottom: "16px",
    },
    qualQuestion: {
      fontSize: "17px",
      lineHeight: "1.5",
      color: "#FAF9F7",
      marginBottom: "16px",
    },
    qualBtns: {
      display: "flex",
      gap: "12px",
    },
    qualBtn: (active) => ({
      padding: "10px 24px",
      fontSize: "11px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      fontFamily: "'Arial', sans-serif",
      fontWeight: "700",
      cursor: "pointer",
      borderRadius: "0",
      background: active ? "#8B1A1A" : "transparent",
      color: active ? "#FAF9F7" : "rgba(250,249,247,0.5)",
      border: active ? "1px solid #8B1A1A" : "1px solid rgba(250,249,247,0.2)",
      transition: "all 180ms ease",
    }),
  };

  // INTRO
  if (screen === "intro") {
    return (
      <div style={styles.app}>
        <div style={styles.container}>
          <div style={styles.logo}>Ola Kimble · Operations Leadership Consultant</div>
          <div style={styles.eyebrow}>Execution Bottleneck Scorecard</div>
          <h1 style={styles.headline}>
            Find out exactly where your foundation is missing.
          </h1>
          <p style={styles.body}>
            22 questions. 5 minutes. A personalized diagnosis that names your
            highest-priority operating system gap and the specific path that closes it.
            Not a score. A designed first step.
          </p>
          <div style={styles.rule} />
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button
              style={styles.btn}
              onMouseEnter={(e) => (e.target.style.filter = "brightness(1.2)")}
              onMouseLeave={(e) => (e.target.style.filter = "none")}
              onClick={() => setScreen("qualifying")}
            >
              Begin the Scorecard →
            </button>
          </div>
          <p style={{ ...styles.body, fontSize: "14px", marginTop: "24px", marginBottom: 0 }}>
            Free. No credit card. Results delivered on screen immediately.
          </p>
        </div>
      </div>
    );
  }

  // QUALIFYING
  if (screen === "qualifying") {
    const allAnswered = QUALIFYING.every((_, i) => qualAnswers[i] !== undefined);
    return (
      <div style={styles.app}>
        <div style={styles.container}>
          <div style={styles.logo}>Ola Kimble · Operations Leadership Consultant</div>
          <div style={styles.eyebrow}>Before we begin</div>
          <h2 style={{ ...styles.headline, fontSize: "clamp(22px, 3vw, 32px)", marginBottom: "12px" }}>
            Three quick questions.
          </h2>
          <p style={{ ...styles.body, fontSize: "16px", marginBottom: "40px" }}>
            These confirm the scorecard is right for where you are.
          </p>
          {QUALIFYING.map((q, i) => (
            <div key={i} style={styles.qualCard}>
              <p style={styles.qualQuestion}>{q}</p>
              <div style={styles.qualBtns}>
                <button
                  style={styles.qualBtn(qualAnswers[i] === true)}
                  onClick={() => setQualAnswers({ ...qualAnswers, [i]: true })}
                >
                  Yes
                </button>
                <button
                  style={styles.qualBtn(qualAnswers[i] === false)}
                  onClick={() => setQualAnswers({ ...qualAnswers, [i]: false })}
                >
                  No
                </button>
              </div>
            </div>
          ))}
          <div style={{ marginTop: "32px" }}>
            <button
              style={{
                ...styles.btn,
                opacity: allAnswered ? 1 : 0.4,
                cursor: allAnswered ? "pointer" : "not-allowed",
              }}
              onClick={() => {
                if (!allAnswered) return;
                if (qualAnswers[0] === false) {
                  setScreen("not-ready");
                } else {
                  setScreen("questions");
                }
              }}
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // NOT READY
  if (screen === "not-ready") {
    return (
      <div style={styles.app}>
        <div style={styles.container}>
          <div style={styles.logo}>Ola Kimble · Operations Leadership Consultant</div>
          <div style={styles.rule} />
          <div style={styles.eyebrow}>Not quite yet</div>
          <h2 style={{ ...styles.headline, fontSize: "clamp(22px, 3vw, 36px)" }}>
            This scorecard is built for a specific stage.
          </h2>
          <p style={styles.body}>
            The foundation work I do is designed for founders who have already proven
            the business works — consistent clients, consistent revenue, building in the
            margins of a full life. If that is not quite where you are yet, the foundation
            work is not the right first step.
          </p>
          <p style={styles.body}>
            The right first step is proving demand. Getting the first clients. Building
            the revenue that confirms the business is real. Once you have that — come back
            and take the scorecard again. The result will be a very different conversation.
          </p>
          <div style={styles.rule} />
          <p style={styles.battleCry}>Confident Executors build no matter the margin.</p>
        </div>
      </div>
    );
  }

  // QUESTIONS
  if (screen === "questions") {
    const labels = ["A", "B", "C"];
    return (
      <div style={styles.app}>
        <div style={styles.container}>
          <div style={styles.logo}>Ola Kimble · Operations Leadership Consultant</div>

          {/* Progress */}
          <div style={styles.progressRow}>
            <div style={styles.progressTrack}>
              <div style={{ ...styles.progressFill, width: `${progress}%` }} />
            </div>
            <span style={styles.progressText}>{answeredCount} of {totalQuestions}</span>
          </div>

          {/* Phase bars */}
          <div style={styles.phaseBar}>
            {PHASES.map((p, i) => (
              <div
                key={p.id}
                style={styles.phaseDot(i === phaseIndex, i < phaseIndex)}
              />
            ))}
          </div>

          {/* Question */}
          <div style={styles.questionCard}>
            <div style={styles.phaseLabel}>
              Phase {currentPhase.id} — {currentPhase.name} · {currentPhase.description}
            </div>
            <div style={styles.question}>{currentQuestion}</div>

            {ANSWERS.map((ans, i) => (
              <button
                key={i}
                style={styles.answerBtn(selected === ans.value)}
                onClick={() => handleAnswer(ans.value)}
                onMouseEnter={(e) => {
                  if (selected !== ans.value) {
                    e.currentTarget.style.background = "rgba(250,249,247,0.08)";
                    e.currentTarget.style.borderColor = "rgba(250,249,247,0.25)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selected !== ans.value) {
                    e.currentTarget.style.background = "rgba(250,249,247,0.04)";
                    e.currentTarget.style.borderColor = "rgba(250,249,247,0.1)";
                  }
                }}
              >
                <span style={styles.answerLabel}>{labels[i]}</span>
                {ans.label}
              </button>
            ))}
          </div>

          <p style={{ ...styles.body, fontSize: "13px", marginBottom: 0, color: "rgba(250,249,247,0.3)" }}>
            Question {questionIndex + 1} of {currentPhase.questions.length} in this phase
          </p>
        </div>
      </div>
    );
  }

  // EMAIL CAPTURE
  if (screen === "email") {
    return (
      <div style={styles.app}>
        <div style={styles.container}>
          <div style={styles.logo}>Ola Kimble · Operations Leadership Consultant</div>
          <div style={styles.eyebrow}>Almost there</div>
          <h2 style={{ ...styles.headline, fontSize: "clamp(22px, 3vw, 36px)" }}>
            Your results are ready.
          </h2>
          <p style={styles.body}>
            Enter your name and email to see your personalized diagnosis.
          </p>
          <input
            style={styles.input}
            type="text"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = "#8B1A1A")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(250,249,247,0.15)")}
          />
          <input
            style={styles.input}
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = "#8B1A1A")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(250,249,247,0.15)")}
          />
          <button
            style={{
              ...styles.btn,
              marginTop: "8px",
              opacity: email && firstName ? 1 : 0.4,
              cursor: email && firstName ? "pointer" : "not-allowed",
            }}
            onClick={() => {
              if (!email || !firstName) return;
              setScreen("result");
            }}
          >
            See My Results →
          </button>
          <p style={{ ...styles.body, fontSize: "13px", marginTop: "16px", marginBottom: 0, color: "rgba(250,249,247,0.3)" }}>
            Your result will also be sent to your inbox.
          </p>
        </div>
      </div>
    );
  }

  // RESULT
  if (screen === "result" && res) {
    return (
      <div style={styles.app}>
        <div style={styles.container}>
          <div style={styles.logo}>Ola Kimble · Operations Leadership Consultant</div>

          <div style={{ ...styles.resultAccent, background: res.color }} />

          <div style={{ ...styles.eyebrow, color: res.color }}>
            Your Result · {res.phase}
          </div>

          <div style={{ ...styles.resultGap, color: res.color }}>
            {firstName ? `${firstName}, your highest-priority gap is:` : "Your highest-priority gap is:"}
          </div>

          <h2 style={styles.resultHeadline}>{res.gap}</h2>

          <p style={styles.resultBody}>{res.body}</p>

          <div style={styles.payoffBox}>
            <p style={styles.payoff}>{res.payoff}</p>
          </div>

          <div style={styles.rule} />

          <p style={{ ...styles.body, fontSize: "16px", marginBottom: "24px" }}>
            The next step is a discovery call. It is free. It is 45 minutes.
            I will name the gap specifically and tell you exactly which path closes it.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button
              style={{ ...styles.btn, background: res.color }}
              onMouseEnter={(e) => (e.target.style.filter = "brightness(1.2)")}
              onMouseLeave={(e) => (e.target.style.filter = "none")}
              onClick={() => window.open("https://collectivevisionconsulting.com", "_blank")}
            >
              {res.cta} →
            </button>
            <button
              style={styles.btnSecondary}
              onClick={() => {
                setScreen("intro");
                setScores({ 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] });
                setPhaseIndex(0);
                setQuestionIndex(0);
                setResult(null);
                setQualAnswers({});
                setFirstName("");
                setEmail("");
              }}
            >
              Retake
            </button>
          </div>

          <div style={styles.rule} />

          {/* Phase breakdown */}
          <div style={{ marginBottom: "40px" }}>
            <p style={{ ...styles.phaseLabel, marginBottom: "16px" }}>
              Your Phase Breakdown
            </p>
            {PHASES.map((phase) => {
              const phaseScore = scores[phase.id].reduce((a, b) => a + b, 0);
              const maxScore = phase.questions.length * 3;
              const pct = Math.round((phaseScore / maxScore) * 100);
              const isLowest = phase.id === (
                Object.keys(scores).sort((a, b) =>
                  scores[a].reduce((x, y) => x + y, 0) - scores[b].reduce((x, y) => x + y, 0)
                )[0]
              );
              return (
                <div key={phase.id} style={{ marginBottom: "16px" }}>
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "6px",
                    alignItems: "center",
                  }}>
                    <span style={{
                      fontSize: "13px",
                      fontFamily: "'Arial', sans-serif",
                      color: isLowest ? res.color : "rgba(250,249,247,0.65)",
                      fontWeight: isLowest ? "700" : "400",
                    }}>
                      Phase {phase.id} — {phase.name}
                      {isLowest ? " ← highest priority" : ""}
                    </span>
                    <span style={{
                      fontSize: "12px",
                      fontFamily: "'Arial', sans-serif",
                      color: "rgba(250,249,247,0.4)",
                    }}>
                      {phaseScore}/{maxScore}
                    </span>
                  </div>
                  <div style={{
                    height: "3px",
                    background: "rgba(250,249,247,0.08)",
                    borderRadius: "1px",
                    position: "relative",
                  }}>
                    <div style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      height: "100%",
                      width: `${pct}%`,
                      background: isLowest ? res.color : "rgba(250,249,247,0.2)",
                      borderRadius: "1px",
                      transition: "width 600ms ease",
                    }} />
                  </div>
                </div>
              );
            })}
          </div>

          <p style={styles.battleCry}>
            Confident Executors build no matter the margin.
          </p>
          <p style={{
            fontSize: "12px",
            color: "rgba(250,249,247,0.2)",
            textAlign: "center",
            marginTop: "8px",
            fontFamily: "'Arial', sans-serif",
          }}>
            © 2026 Collective Vision Consulting, LLC · OlaKimble.com
          </p>
        </div>
      </div>
    );
  }

  return null;
}
