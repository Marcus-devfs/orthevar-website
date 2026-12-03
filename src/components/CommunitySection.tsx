import { InterestForm } from "./InterestForm";

type CommunitySectionProps = {
  discordUrl: string | null;
  githubUrl: string;
};

export function CommunitySection({ discordUrl, githubUrl }: CommunitySectionProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-6">
        <article className="border border-gold/20 bg-arcane/30 p-6">
          <h3 className="font-display text-2xl text-parchment">Discord</h3>
          {discordUrl ? (
            <a href={discordUrl} className="btn btn-ghost mt-5">
              Entrar no Discord
            </a>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-parchment/75">
              O convite do Discord ainda não foi configurado. Nenhum link é exibido no lugar dele.
            </p>
          )}
        </article>
        <article className="border border-gold/20 bg-arcane/30 p-6">
          <h3 className="font-display text-2xl text-parchment">GitHub</h3>
          <p className="mt-4 text-sm leading-relaxed text-parchment/75">
            O código do jogo permanece fechado. A versão de teste para macOS está na Release pública
            v0.4.0. O endereço abaixo é o repositório deste site.
          </p>
          <a href={githubUrl} className="btn btn-ghost mt-5">
            Abrir o repositório do site
          </a>
        </article>
        <article className="border border-gold/20 p-6">
          <h3 className="font-display text-2xl text-parchment">Privacidade</h3>
          <p className="mt-4 text-sm leading-relaxed text-parchment/75">
            Não há conta, login nem banco de dados nesta versão. O formulário não transmite nome, e-mail ou
            mensagem. O que você digita fica só na página, até recarregar ou limpar o formulário. Não escreva
            dados sensíveis.
          </p>
        </article>
      </div>
      <article className="border border-gold/20 bg-ink/40 p-6 sm:p-8">
        <h3 className="font-display text-3xl text-parchment">Interesse em testar</h3>
        <p className="mt-4 text-sm leading-relaxed text-parchment/75">
          Use o formulário para organizar o que você gostaria de dizer. Sugestões e feedback cabem no mesmo
          campo. Enquanto não houver um destino configurado, o envio não sai deste navegador.
        </p>
        <div className="mt-6">
          <InterestForm />
        </div>
      </article>
    </div>
  );
}
