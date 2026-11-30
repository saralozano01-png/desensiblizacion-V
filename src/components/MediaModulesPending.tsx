import { Headphones, Link2, Mic } from 'lucide-react';

export function MediaModulesPending() {
  return (
    <>
      <section id="multimedia" className="scroll-mt-32 border-y border-[#3D4750] bg-[#1C2228] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-4xl tracking-wide text-[#DFE4EA] sm:text-5xl">ARCHIVO DEL BLOG</h2>
            </div>
          </div>

          <div className="grid items-start gap-5 md:grid-cols-2">
            <figure className="p-3">
              <img src={`${import.meta.env.BASE_URL}logo-del-proyecto.png`} alt="Logo del proyecto: un ojo enmarcado por una mira roja" width={1000} height={1000} loading="lazy" className="mx-auto block h-auto w-full max-w-[28rem] object-contain" />
              <figcaption className="mt-3 text-center text-sm text-[#BDC6CE]">Logo del proyecto</figcaption>
            </figure>
            <figure className="mx-auto w-full max-w-[28rem] p-3">
              <a href={`${import.meta.env.BASE_URL}poster-del-blog.png`} target="_blank" rel="noopener noreferrer" className="block" aria-label="Abrir el póster en tamaño original">
                <img src={`${import.meta.env.BASE_URL}poster-del-blog.png`} alt="Póster Sin respuesta: la violencia como espectáculo cotidiano" width={5184} height={7291} loading="lazy" className="block h-auto w-full" />
              </a>
              <figcaption className="mt-3 text-center text-sm text-[#BDC6CE]">Póster del proyecto</figcaption>
            </figure>
          </div>

        </div>
      </section>

      <section id="informes-multimediales" aria-labelledby="primera-experiencia" className="scroll-mt-32 border-y border-[#3D4750] bg-[#161B20] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <h2 id="primera-experiencia" className="font-display text-4xl text-[#DFE4EA]">Informes del módulo multimedial</h2>
          <h3 className="mt-3 font-display text-2xl text-[#BDC6CE] sm:text-3xl">Fábrica abandonada de robots</h3>
          <div lang="es" className="mt-5 space-y-4 hyphens-auto text-justify text-base leading-relaxed text-[#BDC6CE] sm:text-lg">
            <p>El módulo multimedial consistió en la construcción de un espacio de oficina mediante una pared falsa de cartón piedra, un escritorio y un monitor, desde el cual los participantes podían interactuar con una novela gráfica visual ambientada en una fábrica de robots abandonada. La dinámica proponía construir un robot mediante la selección de diferentes mejoras, sin clasificar las opciones como buenas o malas. Esta ausencia de una orientación moral explícita buscaba garantizar la libertad de elección, evitando condicionar las decisiones de los participantes y permitiendo observar sus inclinaciones e intereses sin la presión de ofrecer una respuesta socialmente aceptada.</p>
            <p>La experiencia contemplaba dos recorridos. En uno, las modificaciones respetaban la integridad física y la personalidad del personaje, aunque el usuario todavía podía intervenir y desviarse hacia decisiones más agresivas. En el otro, las mejoras implicaban mutilaciones, prótesis y transformaciones progresivas hasta convertirlo en una herramienta cíborg. Una vez iniciado este segundo recorrido, el usuario debía continuar hasta descubrir, mediante unos expedientes ocultos en un baúl, que el supuesto robot era realmente una persona sometida a experimentación. No existía la posibilidad de revertir las modificaciones: solo podía continuar o abandonar la experiencia. Esta condición simbolizaba la irreversibilidad del daño y cómo una decisión puede tener consecuencias que no desaparecen simplemente por cambiar de opinión.</p>
            <p>La propuesta buscaba cuestionar el morbo, la curiosidad por lo extremo y la deshumanización presentes en el consumo de contenidos digitales, permitiendo identificar comportamientos y reflexionar sobre la propia participación en estas dinámicas. Durante la actividad, los participantes mostraron interés por la historia, la construcción del personaje y sus transformaciones ilustradas y animadas. Sin embargo, algunos necesitaron orientación inicial para comprender la dinámica, lo que evidenció la necesidad de hacer más intuitivas las instrucciones sin anticipar los descubrimientos de la narrativa.</p>
          </div>
          <div className="mx-auto mt-8 grid max-w-3xl items-start gap-5 sm:grid-cols-2">
            {[
              ['foto-1.jpg', 'Participantes frente a EX-07'],
              ['foto-2.jpg', 'Interacción con el panel del ISA'],
              ['foto-3.jpg', 'Vista del montaje'],
              ['participantes-instalacion.png', 'Participantes frente al monitor de la instalación'],
              ['foto-5.jpg', 'Foto grupal al completar la experiencia'],
            ].map(([filename, caption]) => {
              const src = `${import.meta.env.BASE_URL}primera-experiencia/${filename}`;
              return (
                <figure key={src} className="overflow-hidden border border-[#3D4750] bg-[#1C2228] sm:last:col-span-2 sm:last:w-[calc((100%-1.25rem)/2)] sm:last:justify-self-center">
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

      <section aria-labelledby="segunda-experiencia" className="border-t border-[#3D4750] bg-[#161B20] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <h3 id="segunda-experiencia" className="font-display text-2xl text-[#BDC6CE] sm:text-3xl">Módulo objetual e interactivo: Lo que te horroriza, te entretiene</h3>
          <div lang="es" className="mt-5 space-y-4 hyphens-auto text-justify text-base leading-relaxed text-[#BDC6CE] sm:text-lg">
            <p>El módulo consistió en un televisor antiguo sintonizado en estática, sobre cuya pantalla se disponía un ojo y la frase «Lo que te horroriza, te entretiene». Desde el interior del aparato parecía desprenderse un velo blanco que descendía y se extendía sobre el suelo, adquiriendo progresivamente una apariencia sangrienta. La composición buscaba cuestionar el papel de los medios de comunicación en la construcción de nuestra sensibilidad frente a la violencia. La estática representaba la sobresaturación informativa y el flujo constante de imágenes que dificulta distinguir, procesar y dimensionar aquello que consumimos. El ojo aludía a la vigilancia permanente y a la posición del espectador, mientras que el velo funcionaba como una membrana entre la pantalla y la realidad: un filtro que oculta, censura y transforma la violencia, pero que termina contaminándose de ella y desbordándose hacia el espacio cotidiano. De esta manera, la pieza planteaba cómo aquello que inicialmente nos horroriza puede convertirse en entretenimiento y consumo habitual.</p>
            <p>La actividad invitaba a los participantes a escribir pensamientos, ideas o experiencias relacionadas con la vigilancia en redes sociales y adherirlos sobre el velo, haciendo que este se convirtiera progresivamente en un espacio de expresión colectiva. La acumulación de intervenciones propició conversaciones sobre la exposición de la intimidad, la manipulación mediática, experiencias y pensamientos en torno al tema y su repercusión en la sociedad. Así, el montaje no solo buscaba representar estas problemáticas, sino también involucrar al espectador en una reflexión compartida sobre su propia relación con los medios y los contenidos que consume.</p>
          </div>
          <div className="mx-auto mt-8 grid max-w-3xl items-start gap-5 sm:grid-cols-2">
            {[
              'Detalle de la tela y las notas',
              'Monitor de la instalación',
              'Participación junto al montaje',
              'Participantes escribiendo sus notas',
              'Vista de la instalación con el público',
              'Notas de los participantes',
            ].map((caption, index) => {
              const src = `${import.meta.env.BASE_URL}segunda-experiencia/foto-${index + 1}.png`;
              const isNotesPhoto = index === 5;
              return (
                <figure key={src} className="overflow-hidden border border-[#3D4750] bg-[#1C2228]">
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img src={src} alt={caption} loading="lazy" className={isNotesPhoto ? 'block h-auto w-full' : 'aspect-[4/3] w-full object-contain'} />
                  </a>
                  <figcaption className="px-4 py-3 text-sm text-[#BDC6CE]">{caption}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <section id="podcast" className="scroll-mt-32 bg-[#161B20] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-white font-display text-2xl tracking-wide sm:text-3xl">PODCAST</p>
              <h2 className="mt-2 font-display text-4xl tracking-wide text-[#DFE4EA] sm:text-5xl">Empatía en erosión</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#BDC6CE]">Entrevista con Esteban Morales sobre violencia y cultura digital.</p>
            </div>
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
                <div className="flex items-center gap-3"><Headphones className="h-6 w-6 text-[#8B191F]" /><h3 className="font-display text-2xl tracking-wide text-[#DFE4EA]">ESCUCHAR EL EPISODIO</h3></div>
                <audio
                  aria-label="Entrevista con Esteban Morales"
                  className="mt-5 w-full"
                  controls
                  preload="none"
                  src={`${import.meta.env.BASE_URL}podcast/entrevista-esteban-morales.m4a`}
                >
                  Tu navegador no puede reproducir este audio.
                </audio>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
