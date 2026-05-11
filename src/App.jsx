import { useState } from "react";

export default function App() {

  const [question, setQuestion] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [messages, setMessages] =
    useState([]);

  async function askAI() {

    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      content: question
    };

    setMessages(prev => [
      ...prev,
      userMessage
    ]);

    setLoading(true);

    try {

      const response =
        await fetch(
          `http://localhost:5083/api/rag?question=${encodeURIComponent(question)}`
        );

      const data =
        await response.json();

      const aiMessage = {
        role: "assistant",
        content: data.answer,
        usedKnowledgeBase:
          data.usedKnowledgeBase
      };

      setMessages(prev => [
        ...prev,
        aiMessage
      ]);

      setQuestion("");

    } catch (err) {

      console.error(err);

      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: "Có lỗi xảy ra."
        }
      ]);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">

      <div className="max-w-4xl mx-auto p-6">

        <h1 className="text-4xl font-bold mb-2">
          AI Version of Đô
        </h1>

        <p className="text-slate-400 mb-8">
          Ask me anything about:
          fitness, career, coding,
          personal branding...
        </p>

        <div className="bg-slate-800 rounded-2xl p-4">

          <div className="space-y-4 mb-4 min-h-[500px]">

            {
              messages.map((msg, index) => (

                <div
                  key={index}
                  className={
                    msg.role === "user"
                      ? "bg-slate-700 p-4 rounded-xl"
                      : "bg-blue-600 p-4 rounded-xl"
                  }
                >

                  <div className="font-bold mb-1">

                    {
                      msg.role === "user"
                        ? "User"
                        : "AI"
                    }

                  </div>

                  <div className="whitespace-pre-wrap">
                    {msg.content}
                  </div>

                  {
                    msg.usedKnowledgeBase &&
                    (
                      <div className="
                        text-xs
                        mt-2
                        opacity-70
                      ">
                        Used RAG Knowledge Base
                      </div>
                    )
                  }

                </div>
              ))
            }

            {
              loading &&
              (
                <div className="
                  bg-blue-600
                  p-4
                  rounded-xl
                  animate-pulse
                ">
                  AI is thinking...
                </div>
              )
            }

          </div>

          <div className="flex gap-2">

            <input
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              onKeyDown={(e) =>
              {
                if (e.key === "Enter")
                {
                  askAI();
                }
              }}
              className="
                flex-1
                bg-slate-700
                rounded-xl
                px-4
                py-3
                outline-none
              "
              placeholder="
                Ask something...
              "
            />

            <button
              onClick={askAI}
              disabled={loading}
              className="
                bg-blue-600
                px-6
                rounded-xl
                font-bold
              "
            >
              Send
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}