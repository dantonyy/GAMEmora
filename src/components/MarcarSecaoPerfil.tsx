"use client";

import { useEffect } from "react";
import { guardarSecao } from "./BarraNavegacao";

// Não desenha nada: na página do próprio perfil, avisa o menu de que a seção
// atual é "Perfil" (o endereço /u/usuario não diz isso sozinho).
export function MarcarSecaoPerfil() {
  useEffect(() => {
    guardarSecao("/perfil");
  }, []);

  return null;
}
