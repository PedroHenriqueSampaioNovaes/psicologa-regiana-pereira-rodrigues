import type { CSSProperties } from 'react';
import { site } from '../content/site';
import { ClockIcon, PinIcon } from './Icons';
import { WhatsAppButton } from './WhatsAppButton';

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="bg-paper pt-6 pb-16 md:pt-16 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.15fr_1fr] md:gap-14 md:px-8">
        <div>
          <p
            data-enter
            className="mb-3 text-sm font-semibold text-accent md:mb-4"
          >
            {site.name} · Psicóloga · {site.crp}
          </p>
          <h1
            id="inicio-titulo"
            tabIndex={-1}
            data-enter
            style={{ '--enter-delay': '60ms' } as CSSProperties}
            className="text-[1.85rem] font-semibold md:text-5xl md:leading-[1.12]"
          >
            Psicóloga na Avenida Paulista: terapia presencial ou on-line, de segunda a sábado
          </h1>
          <p
            data-enter
            style={{ '--enter-delay': '140ms' } as CSSProperties}
            className="mt-4 max-w-xl text-base text-muted md:mt-5 md:text-lg"
          >
            As sessões costumam durar cerca de 50 minutos e acontecem no meu
            consultório, perto do metrô Brigadeiro, ou por videochamada.
            Trabalho com Terapia Cognitivo-Comportamental, Análise do
            Comportamento e Terapia Breve.
          </p>

          <div
            data-enter
            style={{ '--enter-delay': '220ms' } as CSSProperties}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <WhatsAppButton segment="paciente">
              Conversar pelo WhatsApp
            </WhatsAppButton>
            <a
              href="#contato"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-line bg-white px-6 py-3 text-base font-semibold text-ink no-underline transition-[color,background-color,border-color,transform] duration-150 ease-out-strong hover:border-accent hover:text-accent active:scale-[0.97]"
            >
              Como chegar
            </a>
          </div>
          <p
            data-enter
            style={{ '--enter-delay': '280ms' } as CSSProperties}
            className="mt-3 max-w-xl text-sm text-muted"
          >
            Na primeira mensagem, basta combinar dia e horário. Não é preciso
            contar o que você está sentindo.
          </p>

          <ul
            data-enter
            style={{ '--enter-delay': '340ms' } as CSSProperties}
            className="mt-8 grid gap-3 text-[0.95rem] text-ink"
          >
            <li className="flex items-start gap-3">
              <PinIcon className="mt-0.5 size-5 shrink-0 text-accent" />
              <span>{site.addressShort}</span>
            </li>
            <li className="flex items-start gap-3">
              <ClockIcon className="mt-0.5 size-5 shrink-0 text-accent" />
              <span>Jovens a partir de 12 anos, com consentimento dos responsáveis, e adultos</span>
            </li>
          </ul>
        </div>

        <div className="overflow-hidden rounded-3xl border border-line bg-stone">
          <img
            src="/hero-consultorio.jpg"
            alt="Pessoa sentada em uma poltrona, em um ambiente acolhedor de consultório"
            width={640}
            height={960}
            decoding="async"
            className="hero-photo h-72 w-full object-cover object-[50%_20%] md:h-104"
          />
        </div>
      </div>
    </section>
  );
}
