import "dotenv/config";
import { consultarIgdb } from "../src/lib/igdb";

async function main() {
  // 1) As lojas que o IGDB conhece (queremos o id da Steam)
  const fontes = await consultarIgdb<unknown[]>(
    "external_game_sources",
    "fields *; limit 50;",
  );
  console.log("=== FONTES ===");
  console.log(JSON.stringify(fontes, null, 2));

  // 2) Como o Portal 2 aparece nas outras lojas
  const externos = await consultarIgdb<unknown[]>(
    "external_games",
    'fields *; where game.slug = "portal-2"; limit 20;',
  );
  console.log("=== PORTAL 2 NAS LOJAS ===");
  console.log(JSON.stringify(externos, null, 2));
}

main().catch((erro) => {
  console.error(erro);
  process.exitCode = 1;
});
