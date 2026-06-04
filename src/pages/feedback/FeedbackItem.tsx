import { useEffect, useState } from "react";
import {
  FaUserCircle,
  FaTimes,
  FaLock,
  FaUnlock,
  FaCheck,
  FaPen,
} from "react-icons/fa";
import TextareaAutosize from "react-textarea-autosize";
import { useFeedbackStore } from "../../stores/useFeedbackStore";
import type { GuestMessage } from "./feedback.types";

type ItemMode = "idle" | "verifyEdit" | "editing" | "confirmDelete";
type StatusMsg = { type: "success" | "error"; text: string };

interface FeedbackItemProps {
  item: GuestMessage;
  index: number;
}

export default function FeedbackItem({ item, index }: FeedbackItemProps) {
  const { isAdmin, deleteFeedback, updateFeedback } = useFeedbackStore();

  const [mode, setMode] = useState<ItemMode>("idle");
  const [passwordInput, setPasswordInput] = useState("");
  const [editText, setEditText] = useState(item.text);
  const [statusMsg, setStatusMsg] = useState<StatusMsg | null>(null);

  const canShow = !item.isSecret || isAdmin;

  // 성공 메시지는 2초 후 자동 제거
  useEffect(() => {
    if (statusMsg?.type !== "success") return;
    const t = setTimeout(() => setStatusMsg(null), 2000);
    return () => clearTimeout(t);
  }, [statusMsg]);

  const resetMode = () => {
    setMode("idle");
    setPasswordInput("");
  };

  const enterEditMode = () => {
    setEditText(item.text);
    setMode("editing");
  };

  const handleEditClick = () => {
    if (isAdmin) {
      enterEditMode();
    } else {
      setPasswordInput("");
      setStatusMsg(null);
      setMode("verifyEdit");
    }
  };

  const confirmEditVerify = () => {
    if (passwordInput === item.password) {
      setPasswordInput("");
      enterEditMode();
    } else {
      setStatusMsg({ type: "error", text: "비밀번호가 일치하지 않습니다." });
    }
  };

  const saveEdit = async () => {
    if (editText.trim() === "") {
      setStatusMsg({ type: "error", text: "내용을 입력해주세요." });
      return;
    }
    const success = await updateFeedback(item.id, editText);
    if (success) {
      setStatusMsg({ type: "success", text: "수정되었습니다." });
      setMode("idle");
    } else {
      setStatusMsg({ type: "error", text: "수정에 실패했습니다." });
    }
  };

  const handleConfirmDelete = async () => {
    const result = await deleteFeedback(
      item.id,
      isAdmin ? undefined : passwordInput
    );
    if (!result.success) {
      setStatusMsg({
        type: "error",
        text: result.message || "삭제에 실패했습니다.",
      });
      setPasswordInput("");
    }
    // 성공 시 fetchList()로 아이템이 사라지므로 별도 처리 불필요
  };

  const handlePasswordKeyDown = (
    e: React.KeyboardEvent,
    action: () => void
  ) => {
    if (e.key === "Enter") action();
    if (e.key === "Escape") resetMode();
  };

  return (
    <li
      className={`p-5 rounded-xl border shadow-sm flex gap-4 items-start relative animate-fade-in-up
      ${!canShow ? "bg-gray-50 border-gray-200" : "bg-white border-gray-100"}
      ${item.isSecret && isAdmin ? "border-blue-200 bg-blue-50" : ""}
      opacity-0
    `}
      style={{
        animationDelay: `${(index + 1) * 0.1}s`,
        animationFillMode: "both",
      }}
    >
      {/* 아이콘 */}
      <div
        className={`mt-1 text-3xl flex-none ${
          !canShow ? "text-gray-400" : "text-gray-300"
        }`}
      >
        {item.isSecret ? (
          isAdmin ? (
            <FaUnlock className="text-blue-400" />
          ) : (
            <FaLock />
          )
        ) : (
          <FaUserCircle />
        )}
      </div>

      {/* 본문 */}
      <div className="flex-1 pr-16">
        {/* 헤더 (닉네임, 날짜) */}
        <div className="flex items-center gap-2 mb-1">
          <span className="font-bold text-gray-900">{item.name}</span>
          <span className="text-xs text-gray-400">
            {item.createdAt && item.createdAt.toDate().toLocaleDateString()}
            {item.updatedAt && (
              <span className="ml-1 text-gray-400">(수정됨)</span>
            )}
          </span>
          {item.isSecret && isAdmin && (
            <span className="text-[10px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded font-bold">
              Secret View
            </span>
          )}
        </div>

        {/* 텍스트 / 수정 에디터 */}
        {mode === "editing" ? (
          <TextareaAutosize
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full p-2 border border-blue-300 rounded-lg bg-white outline-none resize-none focus:ring-2 focus:ring-blue-100"
          />
        ) : (
          <p
            className={`leading-relaxed whitespace-pre-wrap break-all ${
              canShow ? "text-gray-800" : "text-gray-400"
            }`}
          >
            {canShow ? item.text : "비공개 메시지입니다."}
          </p>
        )}

        {/* 인라인 상태 메시지 */}
        {statusMsg && (
          <p
            className={`text-xs mt-1.5 ${
              statusMsg.type === "success" ? "text-green-600" : "text-red-500"
            }`}
          >
            {statusMsg.text}
          </p>
        )}

        {/* 수정 비밀번호 확인 UI */}
        {mode === "verifyEdit" && (
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2">
            <span className="text-xs text-gray-500 shrink-0">수정 비밀번호:</span>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              onKeyDown={(e) => handlePasswordKeyDown(e, confirmEditVerify)}
              placeholder="비밀번호"
              autoFocus
              className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={confirmEditVerify}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 px-2 py-1 rounded transition-colors shrink-0"
            >
              확인
            </button>
            <button
              onClick={resetMode}
              className="text-sm text-gray-400 hover:text-gray-500 px-2 py-1 rounded transition-colors shrink-0"
            >
              취소
            </button>
          </div>
        )}

        {/* 삭제 확인 UI */}
        {mode === "confirmDelete" && (
          <div className="mt-3 pt-3 border-t border-red-50 flex items-center gap-2">
            {isAdmin ? (
              <span className="text-xs text-red-500 flex-1">
                관리자 권한으로 삭제하시겠습니까?
              </span>
            ) : (
              <>
                <span className="text-xs text-red-500 shrink-0">삭제 비밀번호:</span>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  onKeyDown={(e) =>
                    handlePasswordKeyDown(e, handleConfirmDelete)
                  }
                  placeholder="비밀번호"
                  autoFocus
                  className="flex-1 text-sm border border-red-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-red-300"
                />
              </>
            )}
            <button
              onClick={handleConfirmDelete}
              className="text-sm font-semibold text-red-600 hover:text-red-700 px-2 py-1 rounded transition-colors shrink-0"
            >
              삭제
            </button>
            <button
              onClick={resetMode}
              className="text-sm text-gray-400 hover:text-gray-500 px-2 py-1 rounded transition-colors shrink-0"
            >
              취소
            </button>
          </div>
        )}
      </div>

      {/* 우상단 버튼 그룹 (idle / editing 모드에서만 표시) */}
      {(mode === "idle" || mode === "editing") && (
        <div className="absolute top-4 right-4 flex gap-1">
          {mode === "idle" && (
            <>
              <button
                onClick={handleEditClick}
                className="text-gray-300 hover:text-blue-500 p-1 transition-colors"
                title="수정"
              >
                <FaPen size={15} />
              </button>
              <button
                onClick={() => {
                  setPasswordInput("");
                  setStatusMsg(null);
                  setMode("confirmDelete");
                }}
                className="text-gray-300 hover:text-red-500 p-1 transition-colors"
                title="삭제"
              >
                <FaTimes size={17} />
              </button>
            </>
          )}

          {mode === "editing" && (
            <>
              <button
                onClick={saveEdit}
                className="text-gray-300 hover:text-green-600 p-1 transition-colors"
                title="저장"
              >
                <FaCheck size={15} />
              </button>
              <button
                onClick={resetMode}
                className="text-gray-300 hover:text-red-500 p-1 transition-colors"
                title="취소"
              >
                <FaTimes size={17} />
              </button>
            </>
          )}
        </div>
      )}
    </li>
  );
}
