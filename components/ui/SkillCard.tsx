type SkillCategory = {
  number: string;
  code: string;
  title: string;
  skills: string[];
  problem?: string;
  howSolved?: string;
  caseUrl?: string;
};

export function SkillCard({ category }: { category: SkillCategory }) {
  return (
    <div className="group h-full [perspective:1100px]">
      <div
        className="
          grid h-full min-h-[420px]
          transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
          [transform-style:preserve-3d] motion-reduce:transition-none
          group-hover:[transform:rotateY(180deg)]
          group-focus-within:[transform:rotateY(180deg)]
        "
      >
        {/* FRENTE: fondo oscuro, texto claro. Sin herramientas ni botón */}
        <article className="col-start-1 row-start-1 flex flex-col rounded-2xl border border-white/10 bg-[#151F32] p-7 [backface-visibility:hidden]">
          <span className="font-mono text-[13px] tracking-[2px] text-[#36DCC4]">
            {category.number}
          </span>

          <h3 className="mb-2 mt-2.5 text-lg font-semibold text-white">
            {category.title}
          </h3>

          <div className="my-5 border-t border-white/10" />

          <div className="space-y-5">
            <div>
              <h4 className="mb-1.5 text-sm font-bold uppercase tracking-wider text-[#36DCC4]">
                Problemática
              </h4>
              <p className="text-sm leading-relaxed text-white text-justify">
                {category.problem}
              </p>
            </div>

            <div>
              <h4 className="mb-1.5 text-sm font-bold uppercase tracking-wider text-[#36DCC4]">
                Aporte
              </h4>
              <p className="text-sm leading-relaxed text-white text-justify">
                {category.howSolved}
              </p>
            </div>
          </div>
        </article>

        {/* REVERSO: fondo oscuro, texto verde. Solo etiquetas y botón */}
        <article className="col-start-1 row-start-1 flex flex-col rounded-2xl border border-white/10 bg-[#19263B] p-7 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {/* Arriba: título */}
          <div>
            <h3 className="text-[22px] font-semibold text-[#36DCC4]">
              Habilidades técnicas
            </h3>
            <div className="mt-5 border-t border-white/10" />
          </div>

          {/* Centro: tags centrados vertical y horizontalmente */}
          <div className="flex flex-1 items-center justify-center py-6">
            <div className="flex flex-wrap justify-center gap-2.5">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#36DCC4]/30 px-3 py-1.5 text-xs font-medium text-[#36DCC4]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Abajo: botón */}
          {category.caseUrl && (
            <a
              href={category.caseUrl ?? "#caso-completo"}
              className="inline-flex w-fit items-center rounded-lg bg-[#36DCC4] px-4 py-2.5 font-mono text-sm font-semibold text-black transition-opacity duration-200 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36DCC4]"
            >
              Ver caso completo
            </a>
          )}
        </article>
      </div>
    </div>
  );
}
