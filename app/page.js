import Confetti from "./confetti";

// Serve a cached (ISR) page and refresh the count in the background at most once per minute,
// instead of blocking every request on the TabNews API.
export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";
const FETCH_TIMEOUT_MS = 3000;

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&page=1&per_page=1`,
      {
        next: { revalidate },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      },
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await getTotalContents();

  return (
    <main className="wrap">
      <Confetti />
      <p className="badge">🚧 Em construção</p>
      <h1>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para pessoas que trabalham com tecnologia e precisam consumir
        conteúdos com valor de verdade.
      </h1>

      <section className="stat" aria-live="polite">
        {total === null ? (
          <p>
            Não foi possível carregar o total de conteúdos publicados agora.
          </p>
        ) : (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong>
            <span>conteúdos publicados no TabNews</span>
          </>
        )}
      </section>

      <a
        className="link"
        href={TABNEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o site oficial do TabNews →
      </a>
    </main>
  );
}
