import { useEffect, useState } from "react";
import FeedbackForm from "./FeedbackForm";
import FeedbackItem from "./FeedbackItem";
import { useFeedbackStore } from "../../stores/useFeedbackStore";
import { FaRegCommentDots } from "react-icons/fa";

export default function Feedback() {
  const { list, isAdmin, fetchList, loginAdmin, logoutAdmin } =
    useFeedbackStore();

  const [showAdminInput, setShowAdminInput] = useState(false);
  const [adminInput, setAdminInput] = useState("");
  const [adminMsg, setAdminMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const handleTitleClick = () => {
    if (isAdmin) {
      logoutAdmin();
      setAdminMsg("관리자 모드 해제");
      setTimeout(() => setAdminMsg(null), 2000);
    } else {
      setShowAdminInput((prev) => !prev);
      setAdminInput("");
      setAdminMsg(null);
    }
  };

  const handleAdminLogin = () => {
    if (loginAdmin(adminInput)) {
      setShowAdminInput(false);
      setAdminInput("");
      setAdminMsg("관리자 모드 ON");
      setTimeout(() => setAdminMsg(null), 2000);
    } else {
      setAdminMsg("비밀번호가 틀렸습니다.");
    }
  };

  const handleAdminKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleAdminLogin();
    if (e.key === "Escape") {
      setShowAdminInput(false);
      setAdminInput("");
      setAdminMsg(null);
    }
  };

  return (
    <div className="flex flex-col gap-8 h-full px-6 md:px-12 pb-12 pt-6 md:pt-12 animate-fade-in-up">
      <div className="flex flex-col gap-4">
        {/* 헤더 */}
        <div>
          <h3
            onClick={handleTitleClick}
            className="font-bold text-gray-800 text-3xl gap-2 ml-1 mb-2 select-none flex items-center gap-1 cursor-default"
          >
            <FaRegCommentDots className="text-2xl text-purple-500" />
            Feedback Messages{" "}
            <span className="text-purple-600 text-sm align-super">
              {list.length}
            </span>
            {isAdmin && (
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                Admin ON
              </span>
            )}
          </h3>

          {/* 인라인 관리자 로그인 UI */}
          {showAdminInput && !isAdmin && (
            <div className="flex items-center gap-2 mt-2 mb-1">
              <input
                type="password"
                value={adminInput}
                onChange={(e) => setAdminInput(e.target.value)}
                onKeyDown={handleAdminKeyDown}
                placeholder="관리자 비밀번호"
                autoFocus
                className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400 w-44"
              />
              <button
                onClick={handleAdminLogin}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 px-2 py-1.5 rounded transition-colors"
              >
                확인
              </button>
              <button
                onClick={() => {
                  setShowAdminInput(false);
                  setAdminInput("");
                  setAdminMsg(null);
                }}
                className="text-sm text-gray-400 hover:text-gray-500 px-2 py-1.5 rounded transition-colors"
              >
                취소
              </button>
            </div>
          )}

          {adminMsg && (
            <p
              className={`text-sm mt-1 ml-1 ${
                adminMsg.includes("틀렸") ? "text-red-500" : "text-gray-500"
              }`}
            >
              {adminMsg}
            </p>
          )}
        </div>

        {/* 피드백 폼 */}
        <FeedbackForm />

        {/* 리스트 */}
        <ul className="grid grid-cols-1 gap-3 select-none">
          {list.map((item, index) => (
            <FeedbackItem key={item.id} item={item} index={index} />
          ))}
          {list.length === 0 && (
            <p className="text-center py-10 text-gray-400 border border-dashed rounded-xl">
              첫 글을 남겨주세요!
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}
