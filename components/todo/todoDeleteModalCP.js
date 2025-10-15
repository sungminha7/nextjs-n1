"use client";

import { deleteTodo } from "@/actions/todoActions";
import { useActionState, useEffect } from "react";

export default function TodoDeleteModalCP({ tno, onClose, changeShow }) {
  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteTodo,
    { result: "" }
  );

  useEffect(() => {
    if (deleteState.result === "success") {
      onClose(); // 부모 컴포넌트의 deleteClose 함수 실행 (라우팅)
      changeShow(false); // 모달을 닫기 위해 부모의 상태 변경
    }
  }, [deleteState.result]); // deleteState.result가 변경될 때마다 이펙트 실행

  return (
    <div className="fixed inset-0 bg-gray-600/50 overflow-y-auto h-full w-full flex items-center justify-center">
      <form action={deleteAction}>
        <input type="hidden" name="tno" value={tno}></input>
        <div className="relative p-8 w-full max-w-sm mx-auto bg-white rounded-xl shadow-lg">
          {/* 모달 푸터 (버튼 그룹) */}
          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-gray-300 "
            >
              삭제
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
