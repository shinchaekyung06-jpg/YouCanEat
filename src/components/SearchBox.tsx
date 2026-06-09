"use client";

type SearchBoxProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchBox({ value, onChange }: SearchBoxProps) {
  return (
    <section id="recommendation-search" className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8">
      <label htmlFor="recommendation-search-input" className="block text-sm font-bold text-leaf-700">
        식당/메뉴 검색
      </label>
      <div className="mt-3 rounded-lg border border-leaf-100 bg-white/88 p-2 shadow-soft backdrop-blur">
        <input
          id="recommendation-search-input"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="식당명 또는 메뉴명을 검색하세요"
          className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-base font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100"
        />
      </div>
    </section>
  );
}
