import { useEffect, useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import TextareaAutosize from "react-textarea-autosize";
import { useFeedbackStore } from "../../stores/useFeedbackStore";

type StatusMsg = { type: "success" | "error"; text: string };

export default function FeedbackForm() {
  const { createFeedback } = useFeedbackStore();

  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSecret, setIsSecret] = useState(false);
  const [statusMsg, setStatusMsg] = useState<StatusMsg | null>(null);

  useEffect(() => {
    if (statusMsg?.type !== "success") return;
    const t = setTimeout(() => setStatusMsg(null), 2000);
    return () => clearTimeout(t);
  }, [statusMsg]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !nickname.trim() || !password.trim()) {
      setStatusMsg({ type: "error", text: "모든 칸에 다 입력해주세요." });
      return;
    }

    const success = await createFeedback({
      name: nickname,
      password,
      text: message,
      isSecret,
    });

    if (success) {
      setStatusMsg({ type: "success", text: "등록되었습니다!" });
      setMessage("");
      setNickname("");
      setPassword("");
      setIsSecret(false);
    } else {
      setStatusMsg({ type: "error", text: "등록에 실패했습니다. 다시 시도해주세요." });
    }
  };

  return (
    <div className="bg-gray-50 p-5 rounded-sm border border-gray-200 animate-fade-in-up opacity-0 -mt-2">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex gap-3">
          <TextareaAutosize
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="피드백이나 조언을 남겨주세요!"
            className="w-full p-3 resize-none border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
          />
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="닉네임"
            className="w-1/2 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호"
            className="w-1/2 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md"
          >
            <FaPaperPlane />
          </button>
        </div>

        {/* 비공개 글 토글 */}
        <div className="flex justify-between items-center mt-1">
          <label className="flex items-center cursor-pointer gap-2 select-none">
            <span
              className={`text-sm font-medium ${
                isSecret ? "text-blue-600" : "text-gray-400"
              }`}
            >
              {isSecret ? (
                "비공개로 설정됨"
              ) : (
                <>
                  클릭 시 <strong>비공개</strong>로 설정됩니다.
                </>
              )}
            </span>
            <div className="relative">
              <input
                type="checkbox"
                className="sr-only"
                checked={isSecret}
                onChange={() => setIsSecret(!isSecret)}
              />
              <div
                className={`block w-10 h-6 rounded-full transition-colors ${
                  isSecret ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
              <div
                className={`dot absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform transform ${
                  isSecret ? "translate-x-4" : ""
                }`}
              />
            </div>
          </label>

          {statusMsg && (
            <p
              className={`text-sm font-medium ${
                statusMsg.type === "success" ? "text-green-600" : "text-red-500"
              }`}
            >
              {statusMsg.text}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
