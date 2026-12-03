import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { urlCapa } from "@/lib/jogos";
import { ChipNota } from "./ChipNota";

type Props = {
  jogo: {
    title: string;
    slug: string;
    coverImageId: string | null;
    totalRating: number | null;
  };
};

export function CartaoJogo({ jogo }: Props) {
  return (
    <Link
      href={`/jogos/${jogo.slug}`}
      className="relative block aspect-[3/4] overflow-hidden rounded-cartao bg-cartao shadow-suave"
    >
      {jogo.coverImageId && (
        <Image
          src={urlCapa(jogo.coverImageId)}
          alt=""
          fill
          sizes="(min-width: 768px) 196px, 144px"
          className="object-cover"
        />
      )}

      {jogo.totalRating != null && (
        <div className="absolute top-3 left-3">
          <ChipNota nota={jogo.totalRating} />
        </div>
      )}

      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-tinta/85 to-transparent p-3 pt-10 font-display text-xl leading-none text-white">
        {jogo.title}
      </span>
    </Link>
  );
}
