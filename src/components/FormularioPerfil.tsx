"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { authClient } from "@/lib/auth-client";
import { Link } from "@/i18n/navigation";

const classeCampo =
  "h-12 w-full rounded-xl border border-borda bg-cartao px-4 text-texto placeholder:text-texto-suave focus:border-primaria focus:outline-none";

export function FormularioPerfil() {
  const t = useTranslations("Configuracoes");
  const { data: sessao, isPending } = authClient.useSession();
  const [erro, setErro] = useState<string | null>(null);
  const [salvo, setSalvo] = useState(false);
  const [salvando, setSalvando] = useState(false);

  if (isPending) {
    return (
      <div
        aria-hidden="true"
        className="h-48 animate-pulse rounded-xl bg-cartao"
      />
    );
  }

  if (!sessao) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-texto-suave">{t("precisaEntrar")}</p>
        <Link
          href="/entrar"
          className="flex h-11 items-center rounded-full bg-primaria px-6 text-sm font-semibold text-white"
        >
          {t("entrar")}
        </Link>
      </div>
    );
  }

  const usuarioAtual =
    sessao.user.displayUsername ?? sessao.user.username ?? "";

  async function aoEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);
    setSalvo(false);
    setSalvando(true);

    const dados = new FormData(evento.currentTarget);
    const nome = String(dados.get("nome")).trim();
    const usuario = String(dados.get("usuario")).trim();
    const mudouUsuario = usuario !== "" && usuario !== usuarioAtual;

    const { error } = await authClient.updateUser({
      name: nome,
      ...(mudouUsuario ? { username: usuario, displayUsername: usuario } : {}),
    });

    setSalvando(false);

    if (error) {
      setErro(error.message ?? t("erroGenerico"));
      return;
    }

    setSalvo(true);
  }

  return (
    <form onSubmit={aoEnviar} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        {t("nome")}
        <input
          name="nome"
          type="text"
          required
          defaultValue={sessao.user.name}
          autoComplete="name"
          className={classeCampo}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        {t("usuario")}
        <input
          name="usuario"
          type="text"
          minLength={3}
          maxLength={20}
          pattern="[A-Za-z0-9_.]+"
          defaultValue={usuarioAtual}
          autoComplete="username"
          className={classeCampo}
        />
        <span className="text-xs font-normal text-texto-suave">
          {t("dicaUsuario")}
        </span>
      </label>

      {erro && (
        <p role="alert" className="text-sm text-rose-300">
          {erro}
        </p>
      )}
      {salvo && (
        <p role="status" className="text-sm text-nota">
          {t("salvo")}
        </p>
      )}

      <button
        type="submit"
        disabled={salvando}
        className="h-12 rounded-full bg-primaria font-semibold text-white shadow-[0_0_16px_rgba(139,92,246,0.5)] disabled:opacity-60"
      >
        {salvando ? t("salvando") : t("salvar")}
      </button>
    </form>
  );
}
