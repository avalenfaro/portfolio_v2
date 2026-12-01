
type SkillCategory = {
  number: string;
  code: string;
  title: string;
  description: string;
  skills: string[];
};

export function SkillCard({ category }: { category: SkillCategory }) {
  return (
    <article className="rounded-md bg-[#151F32] p-6 transition-colors duration-300 hover:bg-[#19263B]">
      <span className="text-xs font-mono tracking-wider text-[#36DCC4]">
        {category.number} / {category.code}
      </span>

      <h3 className="mt-4 text-lg font-semibold text-slate-200">
        {category.title}
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        {category.description}
      </p>

      <div className="my-5 border-t border-slate-700" />

      <ul className="space-y-3">
        {category.skills.map((skill) => (
          <li
            key={skill}
            className="flex items-center gap-3 text-sm text-slate-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#36DCC4]" />
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}