import { FileText, Headphones, Link2, Mic } from 'lucide-react';

const moduleReport = [
  ['Imágenes', 'Los dibujos de EX-07 muestran cómo cambia su apariencia con las decisiones del operador.'],
  ['Contenido', 'La ficción del ISA convierte las intervenciones sobre EX-07 en opciones de un sistema institucional.'],
  ['Proceso', 'La activación, la selección de mejoras y el expediente se ordenaron para que la información aparezca en distintos momentos del recorrido.'],
  ['Reflexión', 'Cuando cambiar a una persona parece tan sencillo como pulsar un botón, ¿qué queda fuera de nuestra atención?'],
];

export function ProjectPoster() {
  return (
    <section aria-labelledby="poster-heading" className="border-t border-[#3D4750] px-4 py-12 text-center">
      <h2 id="poster-heading" className="font-display text-4xl text-[#DFE4EA]">PÓSTER DEL MÓDULO</h2>
      <p className="mt-2 text-[#BDC6CE]">Espacio reservado para el póster definitivo de la experiencia.</p>
    </section>
  );
}

const PendingBadge = () => (
  <span className="border border-[#8B191F]/70 bg-[#421115]/40 px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-[#BDC6CE]">
    MATERIAL PENDIENTE
  </span>
);

export function MediaModulesPending() {
  return (
    <>
      <section id="multimedia" className="border-y border-[#3D4750] bg-[#1C2228] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#8B191F]">MÓDULO MULTIMEDIAL</p>
              <h2 className="mt-2 font-display text-4xl tracking-wide text-[#DFE4EA] sm:text-5xl">ARCHIVO DEL PROYECTO</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#BDC6CE]">Material visual e informe breve de la experiencia interactiva EX-07.</p>
            </div>
          </div>

          <div className="grid items-start gap-5 md:grid-cols-[3fr_2fr]">
            <figure className="border border-[#3D4750] bg-[#161B20] p-3">
              <img src={`${import.meta.env.BASE_URL}logo-del-proyecto.png`} alt="Logo del proyecto: un ojo enmarcado por una mira roja" width={1000} height={1000} loading="lazy" className="mx-auto block h-auto w-full max-w-[28rem] bg-white object-contain" />
              <figcaption className="mt-3 text-center text-sm text-[#BDC6CE]">Logo del proyecto</figcaption>
            </figure>
            <figure className="border border-[#3D4750] bg-[#161B20] p-6">
              <img src="/experiencia-interactiva/images/modulo/neutral_inicio.png" alt="Ilustración inicial de EX-07" loading="lazy" className="mx-auto h-40 max-w-full object-contain" />
              <figcaption className="mt-3 text-center text-sm text-[#BDC6CE]">Diseño inicial de EX-07</figcaption>
            </figure>
          </div>

          <article className="mt-5 border border-[#3D4750] bg-[#161B20] p-6 sm:p-8">
            <div className="flex items-center gap-3"><FileText className="h-6 w-6 text-[#8B191F]" /><h3 className="font-display text-2xl tracking-wide text-[#DFE4EA]">INFORME BREVE DEL MÓDULO</h3></div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {moduleReport.map(([item, description]) => (
                <div key={item} className="border border-[#3D4750] bg-[#20262D] p-4">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#DFE4EA]">{item}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#BDC6CE]">{description}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="primera-experiencia" className="border-y border-[#3D4750] bg-[#161B20] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 id="primera-experiencia" className="font-display text-4xl text-[#DFE4EA]">Primera experiencia multimedial</h2>
          <div className="mt-8 grid items-start gap-5 sm:grid-cols-2">
            {['Participantes frente a EX-07', 'Interacción con el panel del ISA', 'Vista del montaje', 'Recorrido por el blog en la instalación', 'Foto grupal al completar la experiencia'].map((caption, index) => {
              const src = `${import.meta.env.BASE_URL}primera-experiencia/foto-${index + 1}.jpg`;
              return (
                <figure key={src} className="overflow-hidden border border-[#3D4750] bg-[#1C2228]">
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img src={src} alt={caption} loading="lazy" className="aspect-[4/3] w-full object-contain" />
                  </a>
                  <figcaption className="px-4 py-3 text-sm text-[#BDC6CE]">{caption}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <section id="podcast" className="bg-[#161B20] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#8B191F]">APARTADO INDIVIDUAL</p>
              <h2 className="mt-2 font-display text-4xl tracking-wide text-[#DFE4EA] sm:text-5xl">PODCAST</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#BDC6CE]">Entrevista con Esteban Morales sobre violencia y cultura digital.</p>
            </div>
            <PendingBadge />
          </div>

          <div className="grid gap-5 sm:grid-cols-[12.5rem_minmax(0,1fr)]">
            <figure className="w-full max-w-[12.5rem] self-start overflow-hidden border border-[#3D4750] bg-[#1C2228]">
              <img src={`${import.meta.env.BASE_URL}podcast/esteban-morales.png`} alt="Retrato de Esteban Morales" width={768} height={1024} loading="lazy" className="h-auto w-full" />
              <figcaption className="px-5 py-3 font-mono text-xs text-[#BDC6CE]">Esteban Morales · Invitado</figcaption>
            </figure>

            <div className="space-y-5">
              <article className="border border-[#3D4750] bg-[#1C2228] p-6">
                <div className="flex items-center gap-3"><Mic className="h-6 w-6 text-[#8B191F]" /><h3 className="font-display text-2xl tracking-wide text-[#DFE4EA]">Esteban Morales</h3></div>
                <p className="mt-4 text-sm leading-relaxed text-[#BDC6CE]">Profesor e investigador en medios y culturas digitales en la Universidad de Groningen. Estudia cómo las plataformas digitales influyen en la circulación y la experiencia de la violencia.</p>
                <ul className="mt-4 space-y-2 text-sm text-sky-300">
                  <li><a href="https://esteban-morales.com/" className="inline-flex items-center gap-2 underline underline-offset-4"><Link2 className="h-4 w-4" /> Sitio profesional</a></li>
                  <li><a href="https://journals.sagepub.com/doi/10.1177/20563051231196882" className="underline underline-offset-4">Ecologies of Violence on Social Media (2023)</a></li>
                  <li><a href="https://journals.sagepub.com/doi/full/10.1177/14614448241236756" className="underline underline-offset-4">Social Media and the Mediation of Everyday Violence: A Study of Colombian Young Adults’ Experiences</a></li>
                  <li><a href="https://journals.sagepub.com/doi/10.1177/14614448261420823" className="underline underline-offset-4">Context Matters: Understanding the Platformization of Violence (2026)</a></li>
                </ul>
              </article>

              <article className="border border-[#3D4750] bg-[#1C2228] p-6">
                <div className="flex items-center gap-3"><Headphones className="h-6 w-6 text-[#8B191F]" /><h3 className="font-display text-2xl tracking-wide text-[#DFE4EA]">REPRODUCTOR Y TRANSCRIPCIÓN</h3></div>
                <audio
                  aria-label="Entrevista con Esteban Morales"
                  className="mt-5 w-full"
                  controls
                  preload="none"
                  src={`${import.meta.env.BASE_URL}podcast/entrevista-esteban-morales.m4a`}
                >
                  Tu navegador no puede reproducir este audio.
                </audio>
                <div className="mt-3 max-h-40 overflow-auto border border-dashed border-[#41474F] p-4"><p className="font-mono text-[10px] tracking-wider text-[#7D878F]">TRANSCRIPCIÓN SINCRONIZADA</p><p className="mt-2 text-sm leading-relaxed text-[#BDC6CE]">Aquí aparecerá la transcripción literal y se resaltará el fragmento que suene en el audio.</p></div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
