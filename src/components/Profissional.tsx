import { site } from '../content/site';
import { CheckIcon } from './Icons';
import { Section, SectionHeading } from './Section';

const qualifications = [
  'Formação e atuação em Terapia Cognitivo-Comportamental (TCC), Análise do Comportamento (ABA) e Terapia Breve',
  'Pós-graduanda em Neurociência',
  'Vivência com neurodiversidade e Transtorno do Espectro Autista (TEA)',
];

export function Profissional() {
  return (
    <Section id="profissional" tone="sand">
      <div className="grid items-start gap-10 md:grid-cols-[320px_1fr] md:gap-14">
        <div data-reveal className="mx-auto w-full max-w-xs md:mx-0">
          <img
            src="/psicologa-regiana-rodrigues.jpg"
            alt={`Retrato de ${site.name}`}
            width={640}
            height={960}
            loading="lazy"
            decoding="async"
            className="aspect-4/5 w-full rounded-3xl border border-line bg-stone object-cover object-top"
          />
        </div>

        <div>
          <SectionHeading
            id="profissional"
            eyebrow="Apresentação"
            title={`${site.shortName}, psicóloga na Avenida Paulista`}
          />

          <p data-reveal className="max-w-2xl text-lg">
            Atuo na área comportamental há mais de {site.yearsExperience} anos,
            com psicoterapia para jovens e adultos e orientação a famílias,
            escolas e empresas.
          </p>
          <p data-reveal className="mt-4 max-w-2xl text-lg">
            O trabalho começa pela escuta. Junto com cada pessoa, defino
            objetivos e estratégias práticas e reviso o caminho ao longo do
            processo. O atendimento é individual, presencial ou on-line, e
            sigiloso.
          </p>

          <ul data-reveal className="mt-8 grid gap-3">
            {qualifications.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckIcon className="mt-1 size-5 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-8 inline-block rounded-2xl border border-line bg-paper px-5 py-4">
            <p className="text-sm font-semibold tracking-[0.14em] text-muted uppercase">
              Identificação profissional
            </p>
            <p className="mt-1 font-serif text-xl font-semibold">{site.name}</p>
            <p className="text-muted">Psicóloga · {site.crp}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
