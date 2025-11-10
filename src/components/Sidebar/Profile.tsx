import { LogOut } from "lucide-react";
export function Profile() {
  return (
    <div className="flex items-center gap-3 grid-cols-profile">
      <img
        src="https://github.com/LucasSpaiver.png"
        className="w-10 h-10 rounded-full"
        alt=""
      />
      <div className="flex flex-1 flex-col truncate">
        <span className="text-sm font-semibold text-zinc-700">
          Lucas Spavier
        </span>
        <span className="text-sm font-semibold txet-zinc-500 truncate">
          lucas@lucas.com
        </span>
      </div>
      <button type="button" className="ml-auto p-2 hover:bg-zinc-50">
        <LogOut className="w-5 h-5 text-zinc-500"></LogOut>
      </button>
    </div>
  );
}
