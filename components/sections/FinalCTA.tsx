import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function FinalCTA() {
  return (
    <section
      id="cta-final"
      className="section-space-generous bg-azul-noturno text-off-white"
      aria-labelledby="cta-final-heading"
    >
      <Container>
        <p className="editorial-kicker">
          A conversa começa pelo contexto
        </p>
        <h2
          id="cta-final-heading"
          className="type-section-title mt-8 max-w-[72rem] text-balance"
        >
          Onde sua operação está perdendo capacidade?
        </h2>

        <div className="mt-12 grid border-t border-[var(--color-border-on-dark)] pt-8 sm:mt-16 sm:pt-10 lg:grid-cols-12 lg:gap-x-8 lg:pt-12">
          <p className="type-lead max-w-[39rem] text-azul-nevoa/80 lg:col-span-6">
            Conte qual rotina está custando tempo, margem ou controle. Não
            precisa chegar com uma solução definida: começamos pelo cenário e
            avaliamos o próximo passo.
          </p>
          <div className="mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:flex lg:justify-end">
            <Button
              href="/contato"
              size="lg"
              variant="accent"
              className="w-full min-[375px]:w-auto"
              data-event="cta_final_click"
            >
              {siteConfig.primaryCta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
