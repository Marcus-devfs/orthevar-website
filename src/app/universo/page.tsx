import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { universeIntro, universeSections } from "@/content/universe";

export const metadata: Metadata = {
  title: "O universo",
  description:
    "Mundo, magia, academia, Grande Guerra Mágica e os quatro fragmentos de ORTHÉVAR, apenas com o que a documentação narrativa já aprovou.",
};

export default function UniversePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading as="h1" eyebrow={universeIntro.eyebrow} title={universeIntro.title}>
        {universeIntro.text}
      </SectionHeading>
      <div className="mt-20 space-y-20">
        {universeSections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-gold/15 pt-16">
            <SectionHeading eyebrow={section.eyebrow} title={section.title} />
            <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-parchment/80">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {section.table ? (
              <div className="mt-8 overflow-x-auto border border-gold/20">
                <table className="prose-table">
                  <caption className="px-4 py-3 text-left text-sm text-parchment/65">
                    {section.table.caption}
                  </caption>
                  <thead>
                    <tr>
                      {section.table.headers.map((header) => (
                        <th key={header} scope="col">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row.join("-")}>
                        {row.map((cell) => (
                          <td key={cell}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {section.note ? (
              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gold/90">{section.note}</p>
            ) : null}
          </section>
        ))}
      </div>
    </div>
  );
}
