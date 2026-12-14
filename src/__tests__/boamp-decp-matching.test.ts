import { describe, expect, it } from "@jest/globals";
import { appendFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fetchDecpDocuments } from "../services/decp/decp-fetcher";
import { fetchDocuments } from "../services/boamp/boamp-fetcher";
import {
  buildEndpointUrl,
  parseJsonFields,
  type BoampResponse,
} from "../services/boamp/boamp-common";

// === Paramètres à ajuster en dur ===
const DATE_DEBUT = "2024-01-01";
const DATE_FIN = "2026-12-31";
const CODE_DEPARTEMENT = "973";
const PAGE_SIZE = 10;
// Pour reprendre après une interruption : mettre l'offset de la dernière page du CSV
// (les lignes de cette page doivent alors être supprimées du CSV pour éviter les doublons)
const START_OFFSET = 0;
// ===================================

const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];

const RESULTS_PATH = resolve(process.cwd(), "src/__tests__/ressource/boamp-decp-matching.csv");
const SUMMARY_PATH = resolve(
  process.cwd(),
  "src/__tests__/ressource/boamp-decp-matching-summary.txt",
);

describe("BOAMP → DECP matching via identifiantInterne", () => {
  it("paginé sur l'API BOAMP, cherche un DECP pour chaque idInterne trouvé", async () => {
    let totalProcessed = 0;
    let boampsWithIdInterne = 0;
    let boampsWithDecp = 0;
    let totalCount = 0;
    let offset = START_OFFSET;

    if (START_OFFSET === 0) {
      writeFileSync(RESULTS_PATH, "offset;idweb;identifiantInterne;decpIds\n", "utf8");
    }

    // Réécrit à chaque page : si le run est interrompu, on garde l'état au dernier point
    const writeSummary = (status: string) => {
      const lines = [
        `Statut : ${status}`,
        `Période : ${DATE_DEBUT} → ${DATE_FIN} (dept ${CODE_DEPARTEMENT})`,
        `Total BOAMP API : ${totalCount}`,
        `Offset de départ : ${START_OFFSET}, offset courant : ${offset}`,
        `BOAMPs traités (depuis l'offset de départ) : ${totalProcessed}`,
        `BOAMPs avec identifiantInterne : ${boampsWithIdInterne}`,
        `BOAMPs avec DECP : ${boampsWithDecp}`,
        `Mis à jour : ${new Date().toISOString()}`,
      ];
      writeFileSync(SUMMARY_PATH, lines.join("\n") + "\n", "utf8");
    };

    while (true) {
      const endpoint = buildEndpointUrl({
        dateDebut: DATE_DEBUT,
        dateFin: DATE_FIN,
        codeDepartement: CODE_DEPARTEMENT,
        rows: PAGE_SIZE,
        offset,
      });

      const fetchResult = await fetchDocuments<BoampResponse>({ endpoint });
      if (!fetchResult.success || !fetchResult.data) {
        console.log(`✗ Fetch BOAMP échoué à l'offset ${offset}: ${fetchResult.error}`);
        writeSummary(`interrompu (fetch BOAMP échoué à l'offset ${offset})`);
        return;
      }

      const parsed = parseJsonFields(fetchResult.data);
      totalCount = parsed.total_count;

      if (offset === START_OFFSET) {
        console.log(
          `\n=== ${totalCount} BOAMPs entre ${DATE_DEBUT} et ${DATE_FIN} (dept ${CODE_DEPARTEMENT}) ===\n`,
        );
      }

      if (parsed.results.length === 0) break;

      for (const record of parsed.results) {
        totalProcessed++;
        const donnees = record.donnees as unknown as
          | { FNSimple?: { initial?: { communication?: { identifiantInterne?: string } } } }
          | null;
        const idInterne = donnees?.FNSimple?.initial?.communication?.identifiantInterne;
        if (!idInterne) {
          appendFileSync(RESULTS_PATH, `${offset};${record.idweb};;\n`, "utf8");
          continue;
        }
        boampsWithIdInterne++;

        const decpIds: string[] = [];
        for (const year of YEARS) {
          const candidate = `${year}${idInterne}`;
          const decpResult = await fetchDecpDocuments({
            id: candidate,
            rows: 1,
            offset: 0,
          });
          if ((decpResult.data?.total_count ?? 0) >= 1) {
            console.log(`  ✓ ${record.idweb} (idInterne=${idInterne}) → ${candidate}`);
            decpIds.push(candidate);
          }
        }
        if (decpIds.length > 0) boampsWithDecp++;
        appendFileSync(
          RESULTS_PATH,
          `${offset};${record.idweb};${idInterne};${decpIds.join(",")}\n`,
          "utf8",
        );
      }
      writeSummary("en cours");

      if (offset + parsed.results.length >= totalCount) break;
      offset += PAGE_SIZE;
    }

    writeSummary("terminé");
    console.log("\n=== Résumé ===");
    console.log(`BOAMPs avec DECP / total : ${boampsWithDecp} / ${totalProcessed}`);

    expect(true).toBe(true);
  }, 24 * 60 * 60_000);
});
